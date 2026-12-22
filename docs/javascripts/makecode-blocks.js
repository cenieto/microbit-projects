// Convierte los bloques ```blocks del Markdown en imágenes de bloques de MakeCode.
// Usa el renderizador oficial de MakeCode: https://makecode.com/blocks-embed
(function () {
    "use strict";

    var MAKECODE_URL = "https://makecode.microbit.org";
    var RENDERER_LANGUAGE = "es-ES";
    var SNIPPET_SELECTOR = "div.makecode-blocks:not([data-rendered])";

    var rendererFrame = null;
    var isRendererReady = false;
    var nextSnippetNumber = 0;

    function injectRenderer() {
        if (rendererFrame) {
            return;
        }
        rendererFrame = document.createElement("iframe");
        rendererFrame.setAttribute("aria-hidden", "true");
        rendererFrame.style.position = "absolute";
        rendererFrame.style.left = "0";
        rendererFrame.style.bottom = "0";
        rendererFrame.style.width = "1px";
        rendererFrame.style.height = "1px";
        rendererFrame.style.border = "none";
        rendererFrame.src = MAKECODE_URL + "/--docs?render=1&lang=" + RENDERER_LANGUAGE;
        document.body.appendChild(rendererFrame);
    }

    function requestRenderOfPendingSnippets() {
        if (!isRendererReady) {
            return;
        }
        document.querySelectorAll(SNIPPET_SELECTOR).forEach(function (snippetElement) {
            if (!snippetElement.id) {
                nextSnippetNumber += 1;
                snippetElement.id = "makecode-blocks-" + nextSnippetNumber;
            }
            snippetElement.setAttribute("data-rendered", "pending");
            rendererFrame.contentWindow.postMessage(
                {
                    type: "renderblocks",
                    id: snippetElement.id,
                    code: snippetElement.textContent,
                    options: {}
                },
                MAKECODE_URL
            );
        });
    }

    function replaceSnippetWithImage(renderedMessage) {
        var snippetElement = document.getElementById(renderedMessage.id);
        if (!snippetElement || !renderedMessage.uri) {
            return;
        }
        var blocksImage = document.createElement("img");
        blocksImage.src = renderedMessage.uri;
        blocksImage.width = renderedMessage.width;
        blocksImage.height = renderedMessage.height;
        blocksImage.alt = "Programa en bloques de MakeCode";
        blocksImage.className = "makecode-blocks-image";
        snippetElement.textContent = "";
        snippetElement.appendChild(blocksImage);
        snippetElement.setAttribute("data-rendered", "done");
    }

    window.addEventListener("message", function (messageEvent) {
        if (messageEvent.origin !== MAKECODE_URL) {
            return;
        }
        var message = messageEvent.data;
        if (!message || message.source !== "makecode") {
            return;
        }
        if (message.type === "renderready") {
            isRendererReady = true;
            requestRenderOfPendingSnippets();
        } else if (message.type === "renderblocks") {
            replaceSnippetWithImage(message);
        }
    });

    function renderPage() {
        if (!document.querySelector(SNIPPET_SELECTOR)) {
            return;
        }
        injectRenderer();
        requestRenderOfPendingSnippets();
    }

    // MkDocs Material avisa de cada página nueva con document$ (también con navegación instantánea).
    if (typeof window.document$ !== "undefined") {
        window.document$.subscribe(renderPage);
    } else if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderPage);
    } else {
        renderPage();
    }
})();
