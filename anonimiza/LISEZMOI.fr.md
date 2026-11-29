# ANONIMIZA 0.3.2 beta · Remplacement de données sensibles dans des documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650080 (identifiant réservé dans Zenodo ; il devient actif à la publication du dépôt).

Aide locale qui remplace les données sensibles d'un document (PDF textuel, DOCX, ODT, TXT, HTML ou texte collé) par des marqueurs, avec relecture manuelle, avant de l'exploiter, puis permet de rétablir les données réelles à l'aide d'une table de correspondance. Application constituée d'un seul fichier HTML ; le contenu est traité dans le navigateur et n'est envoyé à aucun serveur. L'interface est en espagnol et les règles de détection sont conçues pour des documents en espagnol.

## Limites
- Elle ne garantit pas l'anonymisation : le résultat est au mieux une pseudonymisation réversible ; des données peuvent échapper à la détection ou rester identifiables par le contexte. La relecture humaine est obligatoire.
- Non testée sur des documents réels. La table de correspondance contient les données réelles et ne doit pas être partagée. Les noms de sortie sont toujours identiques : conservez chaque document avec sa table.
- Elle ne lit pas les PDF numérisés, protégés par mot de passe ou de plus de 400 pages. DOC, RTF et ODP ne sont pas pris en charge ; les images sont omises.
- Régression automatisée avec Chrome 153 sous Linux ; le téléchargement autonome et le chargement de documents de test ont été testés aussi avec les moteurs Firefox et WebKit sous Linux. Non testée avec les navigateurs Firefox ou Safari réels, de vrais appareils mobiles ni d'anciens navigateurs. Version bêta, sans garantie.

## Téléchargement et identité
Le bouton en bas de l’application génère, dans le navigateur et hors ligne, un fichier identique octet par octet au fichier publié (même SHA-256). Il faut un navigateur disposant de `DecompressionStream`. Le volet « Acerca de » (À propos) indique l’auteur, l’ORCID, le DOI, la notice Zenodo, la licence, la provenance et la documentation.

## Licence
© 2026 Manuel Barrera Anglada. Sous licence EUPL 1.2 (licence publique de l'Union européenne). Les composants tiers conservent leurs propres licences.

## Crédits
Direction humaine du projet : Manuel Barrera Anglada (initiative, exigences, décisions et acceptation). Assistance par intelligence artificielle : Claude (Anthropic) pour le développement et les tests du code ; ChatGPT (OpenAI) pour la définition conceptuelle et la relecture. Les systèmes d'IA ne figurent pas comme auteurs.
