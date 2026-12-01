# ANONIMIZA 0.5.0 beta · Remplacement de données sensibles dans des documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI de l'œuvre (toutes les versions) : 10.5281/zenodo.24650079.

Aide locale qui remplace les données sensibles d'un document (PDF textuel, DOCX, ODT, TXT, HTML ou texte collé) par des marqueurs, avec relecture manuelle, puis permet de rétablir les données réelles à l'aide d'une table de correspondance. Un seul fichier HTML ; le contenu est traité dans le navigateur et n'est envoyé à aucun serveur.

Six options de langue, pour l'interface et la détection : espagnol, galicien, catalan, valencien, basque et aranais (occitan). Les règles de l'espagnol s'appliquent toujours avec la langue choisie. **Aucune personne compétente n'a relu les traductions ni les règles autres que l'espagnol.** Les documents en anglais ou en français ne sont pas pris en charge.

## Limites
- L'anonymisation n'est pas garantie : le résultat est au mieux une pseudonymisation réversible. La relecture humaine est obligatoire.
- Un nom inconnu sans civilité, intitulé ni contexte peut rester visible sans avertissement. Les données possibles non masquées sont proposées à la relecture ; rien n'y est remplacé automatiquement.
- Un nom de famille isolé est rétabli sous la forme du nom complet. Une rue sans numéro ni intitulé d'adresse n'est pas masquée.
- Non testée sur des documents réels. La table de correspondance contient les données réelles et ne doit pas être partagée.
- Pas de PDF numérisés, protégés ou de plus de 400 pages. DOC, RTF et ODP ne sont pas pris en charge ; les images sont omises.
- Testée avec Chrome sous Linux, en partie avec les moteurs Firefox et WebKit. Non testée sur des appareils réels. Version bêta, sans garantie.

## Licence et crédits
© 2026 Manuel Barrera Anglada. Licence EUPL 1.2. Les composants tiers conservent leurs licences. Direction humaine : Manuel Barrera Anglada. Assistance par IA : Claude (Anthropic) pour le code et les tests ; ChatGPT (OpenAI) pour la définition conceptuelle, la direction opérationnelle et la relecture. Les systèmes d'IA ne figurent pas comme auteurs.
