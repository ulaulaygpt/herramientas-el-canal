# △ ANONIMIZA 0.9.4 beta
## Reversible document pseudonymisation

ANONIMIZA is a free, independent, local proof of concept from El Canal. It helps users separate identifying data from document content, review proposed replacements, work on the resulting document, and restore recognised data using a locally held encrypted recovery file. It is not irreversible anonymisation, a certification of legal compliance, or a guarantee of complete detection. Pseudonymised documents may remain personal data.

Open the standalone HTML in a compatible browser with WebCrypto. Load DOCX, ODT, text-based PDF, TXT, HTML or pasted text. Select an appropriate language and choose Protect. Review all proposed replacements, add missing items manually, and compare the entire output with the original even when there are no warnings. Save the treated document and encrypted `.anoeq` recovery file separately with a long, unique passphrase. Optionally include the original file. Never provide the recovery file, password or private report to an AI. Preserve every complete protection tag when working with AI. To recover, open the recovery file, enter the password, then choose the stored files or the treated/derived document. Explicitly close the recovery file afterwards.

The original file is available byte-for-byte only if included. Verified reconstruction refers to the extracted text, not the original file layout. Derived documents restore recognised complete tags only, not meaning or missing tags. Partial masks are not restorable by matching tags in derived documents.

Detection of names without a title or label is incomplete. English and French profiles are experimental; the selected interface language also controls the detection profile. Images, QR codes, scanned PDFs and various document elements are not covered. Hidden text may become visible. Full human review is required. See the Spanish detailed guide, scope and test report. There has been no external cryptographic audit, legal certification or native-speaker review. This is not an official product of any administration or data protection authority.

© 2026 Manuel Barrera Anglada · [ORCID](https://orcid.org/0009-0000-8891-7021) · [El Canal](https://elcanal.es/). EUPL 1.2 for project software; third-party components keep their own licences. Human direction and decisions by Manuel Barrera Anglada; assistance from ChatGPT (OpenAI) and Claude (Anthropic), including development, testing and separate adversarial review. AI systems are not authors.

Contact and suggestions: contacto@elcanal.es. No technical support or commitment to respond. Do not send confidential documents, passwords or recovery files. Beta software, without warranty under the licence.

## References

- [Version DOI](https://doi.org/10.5281/zenodo.24919073) · [Concept DOI (all versions)](https://doi.org/10.5281/zenodo.24650079).
- [GitHub pre-release](https://github.com/ulaulaygpt/herramientas-el-canal/releases/tag/v0.9.4-beta).
- The HTML contains the code run by F5n. [`fuente/`](fuente/README.md) is historical and does not build F5n.
