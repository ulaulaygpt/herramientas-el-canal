# ANONIMIZA 0.3.2 beta · Replacement of sensitive data in documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650080 (identifier reserved in Zenodo; it becomes active when the deposit is published).

Local aid that replaces sensitive data in a document (text-based PDF, DOCX, ODT, TXT, HTML or pasted text) with placeholders, with manual review, before working with it, and later restores the real data using an equivalence table. Single-file HTML application; content is processed inside the browser and is not sent to any server. The user interface is in Spanish and the detection rules are designed for Spanish documents.

## Limitations
- It does not guarantee anonymisation: the result is at most reversible pseudonymisation; data may go undetected or remain identifiable from context. Human review is mandatory.
- Not tested with real documents. The equivalence table contains the real data and must not be shared. Output file names are always the same: keep each document with its own table.
- It does not read scanned or password-protected PDFs, or PDFs over 400 pages. DOC, RTF and ODP are not supported; images are omitted.
- Automated regression on Chrome 153 on Linux; the self-download and test document loading were also tested with the Firefox and WebKit engines on Linux. Not tested on real Firefox or Safari, real mobile devices or old browsers. Beta version, without warranty.

## Download and identity
The button at the bottom of the app builds, inside the browser and offline, a file byte-identical to the published one (same SHA-256). It needs a browser with `DecompressionStream`. The “Acerca de” (About) panel shows authorship, ORCID, DOI, Zenodo record, licence, provenance and documentation links.

## Licence
© 2026 Manuel Barrera Anglada. Licensed under the EUPL 1.2 (European Union Public Licence). Third-party components keep their own licences.

## Credits
Human project direction: Manuel Barrera Anglada (initiative, requirements, decisions and acceptance). Artificial intelligence assistance: Claude (Anthropic) in code development and testing; ChatGPT (OpenAI) in conceptual definition and review. AI systems are not listed as authors.
