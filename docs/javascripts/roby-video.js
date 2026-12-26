// Enseña los enlaces encima del vídeo de Roby mientras los nombra.
// Cada enlace lleva data-start y data-end: los segundos del vídeo en los que se ve.
(function () {
    "use strict";

    var PLAYER_SELECTOR = ".roby-video";

    function isLinkVisibleAtTime(linkElement, currentSeconds) {
        var startSeconds = Number(linkElement.dataset.start);
        var endSeconds = Number(linkElement.dataset.end);
        return currentSeconds >= startSeconds && currentSeconds < endSeconds;
    }

    function connectLinksToVideo(playerElement, videoElement) {
        var linkElements = playerElement.querySelectorAll(".roby-video__link");

        function showLinksOfCurrentTime() {
            linkElements.forEach(function (linkElement) {
                linkElement.hidden = !isLinkVisibleAtTime(linkElement, videoElement.currentTime);
            });
        }

        videoElement.addEventListener("timeupdate", showLinksOfCurrentTime);
        videoElement.addEventListener("seeked", showLinksOfCurrentTime);
        linkElements.forEach(function (linkElement) {
            linkElement.addEventListener("click", function () {
                videoElement.pause();
            });
        });
    }

    // La pantalla completa del propio vídeo taparía los enlaces: se agranda la caja que
    // tiene el vídeo y los enlaces. Donde no se puede (iPhone), el botón no sale.
    function connectFullscreenButton(playerElement) {
        var buttonElement = playerElement.querySelector(".roby-video__fullscreen");
        var screenElement = playerElement.querySelector(".roby-video__screen");
        var canUseFullscreen = Boolean(document.fullscreenEnabled && screenElement.requestFullscreen);
        buttonElement.hidden = !canUseFullscreen;
        buttonElement.addEventListener("click", function () {
            screenElement.requestFullscreen();
        });
    }

    function connectPlayers() {
        document.querySelectorAll(PLAYER_SELECTOR).forEach(function (playerElement) {
            connectLinksToVideo(playerElement, playerElement.querySelector("video"));
            connectFullscreenButton(playerElement);
        });
    }

    document.addEventListener("DOMContentLoaded", connectPlayers);
})();
