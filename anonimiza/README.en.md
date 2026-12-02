# ANONIMIZA 0.7.0 beta · Replacement of sensitive data in documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI of the work (all versions): 10.5281/zenodo.24650079.

Local aid that replaces sensitive data in a document (text-based PDF, DOCX, ODT, TXT, HTML or pasted text) with placeholders, with manual review, and later restores the real data using an equivalence table. Single-file HTML application; content is processed inside the browser and is not sent to any server.

Eight language options, for interface and detection: Spanish, Galician, Catalan, Valencian, Basque, Aranese (Occitan), English and French. English covers United Kingdom and United States usage; French covers France, with some Quebec and Belgian cases. For the Spanish-language options, Spanish rules always apply together with the chosen language; English and French are independent profiles with their own identifiers (NINO, SSN, NIR, SIREN/SIRET…). In every option the other profiles suggest candidates for review in mixed documents and never replace anything on their own. **No competent human reviewer has checked the translations or detection rules other than Spanish.**

## Limitations
- Placeholders always keep their Spanish form ([PERSONA_1], [DIRECCION_1]…) in every language, so a document anonymised in one language can be restored in another. The equivalence table, its file name and its headers are shown in the interface language.
- An electronic-signature or verification-code block is removed entirely.
- An identifier with a recognisable format and an explicit label (IBAN, NINO, SIREN, company number…) is hidden even when its check digits do not validate.
- A lower-case name whose first name is not in the repertoire is offered for review, not hidden automatically.
- It does not guarantee anonymisation: the result is at most reversible pseudonymisation; data may go undetected or remain identifiable from context. Human review is mandatory.
- Unknown names without a title, label or context may remain visible without warning. Possible items that were not hidden are listed for review; nothing in that list is replaced automatically.
- A surname used alone is restored as the full name. A street without a number or an address label is not hidden.
- Not tested with real documents. The equivalence table contains the real data and must not be shared.
- No scanned or password-protected PDFs, nor PDFs over 400 pages. DOC, RTF and ODP are not supported; images are omitted.
- Tested with Chrome on Linux, partly with the Firefox and WebKit engines. Not tested on real devices. Beta version, without warranty.

## Licence and credits
© 2026 Manuel Barrera Anglada. EUPL 1.2. Third-party components keep their own licences. Human direction: Manuel Barrera Anglada. AI assistance: Claude (Anthropic) in code development and testing; ChatGPT (OpenAI) in conceptual definition, operational direction and review. AI systems are not listed as authors.
