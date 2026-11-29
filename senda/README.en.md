# SENDA 0.6.0 beta · Access and resource organiser

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650071 (identifier reserved in Zenodo; it becomes active when the deposit is published).

Single-file HTML application that gathers on one page the links and files a person or organisation uses daily, arranged in modules and searchable. The list can be edited in a personal or shared folder (recursos.json and recursos.js files, with earlier revisions). The 16 initial resources are examples that can be changed or deleted. The page sends no data, includes no analytics and works offline. The user interface is in Spanish.

## Limitations
- Security: the recursos.js file runs as JavaScript code; anyone able to write to the folder can run code in the browser of everyone who opens SENDA. Restrict write permission.
- No Content Security Policy is included, and it does not protect against fraudulent links (phishing).
- Editing requires a browser with folder selection, such as desktop Chrome or Edge. No simultaneous editing.
- Automatically tested only on Chrome (Chromium) 153 on Linux with a simulated folder; not on Windows, real network drives or mobile devices. Beta version, without warranty.

## Licence
© 2026 Manuel Barrera Anglada. Licensed under the EUPL 1.2 (European Union Public Licence).

## Credits
Human project direction: Manuel Barrera Anglada (initiative, requirements, decisions and acceptance). Artificial intelligence assistance: Claude (Anthropic) in code development and testing; ChatGPT (OpenAI) in conceptual definition and review. AI systems are not listed as authors.
