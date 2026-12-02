# ANONIMIZA 0.7.0 beta · Remplacement de données sensibles dans des documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI de l'œuvre (toutes les versions) : 10.5281/zenodo.24650079.

Aide locale qui remplace les données sensibles d'un document (PDF textuel, DOCX, ODT, TXT, HTML ou texte collé) par des marqueurs, avec relecture manuelle, puis permet de rétablir les données réelles à l'aide d'une table de correspondance. Un seul fichier HTML ; le contenu est traité dans le navigateur et n'est envoyé à aucun serveur.

Huit options de langue, pour l'interface et la détection : espagnol, galicien, catalan, valencien, basque, aranais (occitan), anglais et français. L'anglais couvre les usages du Royaume-Uni et des États-Unis ; le français, ceux de la France, avec quelques cas du Québec et de la Belgique. Pour les options hispaniques, les règles de l'espagnol s'appliquent toujours avec la langue choisie ; l'anglais et le français sont des profils indépendants avec leurs propres identifiants (NINO, SSN, NIR, SIREN/SIRET…). Dans toutes les options, les autres profils proposent des candidats à relire dans les documents mixtes et ne remplacent jamais rien d'eux-mêmes. **Aucune personne compétente n'a relu les traductions ni les règles autres que l'espagnol.**

## Limites
- Les marqueurs gardent toujours leur forme espagnole ([PERSONA_1], [DIRECCION_1]…) dans toutes les langues, afin qu'un document anonymisé dans une langue puisse être rétabli dans une autre. La table de correspondance, son nom de fichier et ses en-têtes s'affichent dans la langue de l'interface.
- Un bloc de signature électronique ou de code de vérification est supprimé en entier.
- Un identifiant au format reconnaissable et portant un intitulé explicite (IBAN, NINO, SIREN, numéro d'entreprise…) est masqué même si ses chiffres de contrôle ne sont pas valides.
- Un nom en minuscules dont le prénom ne figure pas au répertoire est proposé à la relecture, non masqué automatiquement.
- L'anonymisation n'est pas garantie : le résultat est au mieux une pseudonymisation réversible. La relecture humaine est obligatoire.
- Un nom inconnu sans civilité, intitulé ni contexte peut rester visible sans avertissement. Les données possibles non masquées sont proposées à la relecture ; rien n'y est remplacé automatiquement.
- Un nom de famille isolé est rétabli sous la forme du nom complet. Une rue sans numéro ni intitulé d'adresse n'est pas masquée.
- Non testée sur des documents réels. La table de correspondance contient les données réelles et ne doit pas être partagée.
- Pas de PDF numérisés, protégés ou de plus de 400 pages. DOC, RTF et ODP ne sont pas pris en charge ; les images sont omises.
- Testée avec Chrome sous Linux, en partie avec les moteurs Firefox et WebKit. Non testée sur des appareils réels. Version bêta, sans garantie.

## Licence et crédits
© 2026 Manuel Barrera Anglada. Licence EUPL 1.2. Les composants tiers conservent leurs licences. Direction humaine : Manuel Barrera Anglada. Assistance par IA : Claude (Anthropic) pour le code et les tests ; ChatGPT (OpenAI) pour la définition conceptuelle, la direction opérationnelle et la relecture. Les systèmes d'IA ne figurent pas comme auteurs.
