"""
Builds the PDF of the design sheet (ficha de diseno) from its Markdown file.

The Markdown file is the only source: the PDF is generated from it, so both always say
the same. The PDF is written next to the Markdown file, where mkdocs publishes it, and the
page links to it.

Usage:
    python scripts/build_ficha_pdf.py
"""

import re
import sys
from pathlib import Path

import markdown
from weasyprint import HTML

REPOSITORY_FOLDER = Path(__file__).resolve().parent.parent
SHEET_FOLDER = REPOSITORY_FOLDER / "docs" / "estacion-meteorologica"
MARKDOWN_PATH = SHEET_FOLDER / "ficha-de-diseno.md"
PDF_PATH = SHEET_FOLDER / "ficha-de-diseno.pdf"

MARKDOWN_EXTENSIONS = [
    "admonition",
    "attr_list",
    "pymdownx.details",
    "pymdownx.superfences",
    "pymdownx.tasklist",
    "tables",
]
MARKDOWN_EXTENSION_CONFIGS = {"pymdownx.tasklist": {"custom_checkbox": True}}

DOWNLOAD_LINE = re.compile(r"^.*ficha-de-diseno\.pdf.*$", re.MULTILINE)
"""The line of the page that links to this PDF: it makes no sense inside the PDF."""

PRINT_STYLE = """
@page { size: A4; margin: 1.6cm 1.6cm 1.8cm 1.6cm;
        @bottom-center { content: "Ficha de diseño · página " counter(page) " de "
                         counter(pages); font-size: 9pt; color: #666; } }
body { font-family: "DejaVu Sans", "Liberation Sans", Arial, sans-serif;
       font-size: 10.5pt; line-height: 1.4; color: #111; }
h1 { font-size: 22pt; margin: 0 0 0.4cm 0; }
h2 { font-size: 14pt; margin: 0.7cm 0 0.2cm 0; border-bottom: 1px solid #999;
     break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 0.3cm 0; break-inside: avoid; }
th, td { border: 1px solid #555; padding: 0.22cm 0.25cm; text-align: left;
         vertical-align: top; }
th { background: #e9eef3; }
td { height: 0.75cm; }
th:first-child:nth-last-child(2) { width: 42%; }
p:has(+ table) { break-after: avoid; }
code { font-family: "DejaVu Sans Mono", monospace; font-size: 9.5pt;
       background: #f0f0f0; padding: 0 2px; }
.admonition { border: 1px solid #888; border-left: 5px solid #3b82a0;
              padding: 0.2cm 0.4cm; margin: 0.35cm 0; break-inside: avoid; }
.admonition.danger { border-left-color: #c0392b; }
.admonition-title { font-weight: bold; margin: 0 0 0.1cm 0; }
details { border: 1px solid #888; padding: 0.2cm 0.4cm; margin: 0.35cm 0;
          break-inside: avoid; }
summary { font-weight: bold; }
ul.task-list { list-style: none; padding-left: 0.2cm; }
ul.task-list li { margin: 0.2cm 0; padding-left: 0.7cm; text-indent: -0.7cm; }
.task-list-control input { display: none; }
.task-list-indicator { display: inline-block; width: 0.38cm; height: 0.38cm;
                       border: 1.5px solid #111; margin-right: 0.25cm;
                       vertical-align: middle; }
"""


def build_html_from_markdown(markdown_text: str) -> str:
    """
    Converts the Markdown of the sheet to a printable HTML page.

    Args:
        markdown_text: The content of ficha-de-diseno.md.

    Returns:
        A complete HTML document with the print style.
    """
    text_without_download_line = DOWNLOAD_LINE.sub("", markdown_text)
    body_html = markdown.markdown(
        text_without_download_line,
        extensions=MARKDOWN_EXTENSIONS,
        extension_configs=MARKDOWN_EXTENSION_CONFIGS,
    )
    body_with_open_details = body_html.replace("<details", "<details open")
    return wrap_body_in_printable_page(body_with_open_details)


def wrap_body_in_printable_page(body_html: str) -> str:
    """
    Puts the HTML of the body in a complete page with the print style.

    Args:
        body_html: The HTML that goes inside the body.

    Returns:
        A complete HTML document.
    """
    return (
        '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'
        f"<style>{PRINT_STYLE}</style></head><body>{body_html}</body></html>"
    )


def build_ficha_pdf(markdown_path: Path, pdf_path: Path) -> None:
    """
    Writes the PDF of the sheet.

    Args:
        markdown_path: The Markdown file of the sheet.
        pdf_path: Where the PDF is written.
    """
    html_text = build_html_from_markdown(markdown_path.read_text(encoding="utf-8"))
    HTML(string=html_text).write_pdf(pdf_path)


def main() -> int:
    """
    Builds the PDF next to the Markdown file.

    Returns:
        The exit code of the program.
    """
    build_ficha_pdf(MARKDOWN_PATH, PDF_PATH)
    sys.stdout.write(f"{PDF_PATH.relative_to(REPOSITORY_FOLDER)}\n")
    return 0


is_run_as_script = __name__ == "__main__"
if is_run_as_script:
    raise SystemExit(main())
