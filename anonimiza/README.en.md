# ANONIMIZA 0.5.0 beta · Replacement of sensitive data in documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI of the work (all versions): 10.5281/zenodo.24650079.

Local aid that replaces sensitive data in a document (text-based PDF, DOCX, ODT, TXT, HTML or pasted text) with placeholders, with manual review, and later restores the real data using an equivalence table. Single-file HTML application; content is processed inside the browser and is not sent to any server.

Six language options, for interface and detection: Spanish, Galician, Catalan, Valencian, Basque and Aranese (Occitan). Spanish rules always apply together with the chosen language. **No competent human reviewer has checked the non-Spanish translations or detection rules.** English and French documents are not supported.

## Limitations
- It does not guarantee anonymisation: the result is at most reversible pseudonymisation; data may go undetected or remain identifiable from context. Human review is mandatory.
- Unknown names without a title, label or context may remain visible without warning. Possible items that were not hidden are listed for review; nothing in that list is replaced automatically.
- A surname used alone is restored as the full name. A street without a number or an address label is not hidden.
- Not tested with real documents. The equivalence table contains the real data and must not be shared.
- No scanned or password-protected PDFs, nor PDFs over 400 pages. DOC, RTF and ODP are not supported; images are omitted.
- Tested with Chrome on Linux, partly with the Firefox and WebKit engines. Not tested on real devices. Beta version, without warranty.

## Licence and credits
© 2026 Manuel Barrera Anglada. EUPL 1.2. Third-party components keep their own licences. Human direction: Manuel Barrera Anglada. AI assistance: Claude (Anthropic) in code development and testing; ChatGPT (OpenAI) in conceptual definition, operational direction and review. AI systems are not listed as authors.
