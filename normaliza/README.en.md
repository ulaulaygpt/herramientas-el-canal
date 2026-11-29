# NORMALIZA 1.3.2 · Text and document normaliser

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650052 (identifier reserved in Zenodo; it becomes active when the deposit is published).

Single-file HTML application that runs in the browser, with no installation, account or connection. It takes pasted text or a document (ODT, DOCX, text-based PDF, TXT, HTML) and applies a uniform format, using preset or custom settings, so it can be copied or downloaded as ODT, DOCX, TXT, HTML or PDF (through the browser print dialog). Content is processed inside the browser, and the file security policy blocks any network connection the application itself could start. The user interface is in Spanish.

## Limitations
- It does not read scanned PDFs (no character recognition), password-protected PDFs or PDFs over 400 pages. DOC, RTF and ODP are not supported.
- In PDFs, paragraphs, lists and tables are rebuilt from text positions and may contain errors. Images are omitted and some formatting may change: always check the result.
- Automated regression on Chrome 153 on Linux; the self-download and test document loading were also tested with the Firefox and WebKit engines on Linux. Not tested on real Firefox or Safari, real mobile devices or old browsers.
- Provided without warranty.

## Download and identity
The button at the bottom of the app builds, inside the browser and offline, a file byte-identical to the published one (same SHA-256). It needs a browser with `DecompressionStream`. The “Acerca de” (About) panel shows authorship, ORCID, DOI, Zenodo record, licence, provenance and documentation links.

## Licence
© 2026 Manuel Barrera Anglada. Licensed under the EUPL 1.2 (European Union Public Licence). Third-party components keep their own licences.

## Credits
Human project direction: Manuel Barrera Anglada (initiative, requirements, decisions and acceptance). Artificial intelligence assistance: Claude (Anthropic) in code development and testing; ChatGPT (OpenAI) in conceptual definition and review. AI systems are not listed as authors.
