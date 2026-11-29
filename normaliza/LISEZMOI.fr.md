# NORMALIZA 1.3.2 · Normaliseur de textes et de documents

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650052 (identifiant réservé dans Zenodo ; il devient actif à la publication du dépôt).

Application constituée d'un seul fichier HTML, fonctionnant dans le navigateur, sans installation, compte ni connexion. Elle prend un texte collé ou un document (ODT, DOCX, PDF textuel, TXT, HTML) et lui applique une mise en forme homogène, avec des réglages prédéfinis ou personnalisés, pour le copier ou le télécharger en ODT, DOCX, TXT, HTML ou PDF (via l'impression du navigateur). Le contenu est traité dans le navigateur et la politique de sécurité du fichier bloque les connexions réseau que l'application pourrait établir. L'interface est en espagnol.

## Limites
- Elle ne lit pas les PDF numérisés (pas de reconnaissance de caractères), protégés par mot de passe ou de plus de 400 pages. Les formats DOC, RTF et ODP ne sont pas pris en charge.
- Dans les PDF, paragraphes, listes et tableaux sont reconstitués d'après la position du texte et peuvent comporter des erreurs. Les images sont omises et la mise en forme peut changer : vérifiez toujours le résultat.
- Régression automatisée avec Chrome 153 sous Linux ; le téléchargement autonome et le chargement de documents de test ont été testés aussi avec les moteurs Firefox et WebKit sous Linux. Non testée avec les navigateurs Firefox ou Safari réels, de vrais appareils mobiles ni d'anciens navigateurs.
- Fournie sans garantie.

## Téléchargement et identité
Le bouton en bas de l’application génère, dans le navigateur et hors ligne, un fichier identique octet par octet au fichier publié (même SHA-256). Il faut un navigateur disposant de `DecompressionStream`. Le volet « Acerca de » (À propos) indique l’auteur, l’ORCID, le DOI, la notice Zenodo, la licence, la provenance et la documentation.

## Licence
© 2026 Manuel Barrera Anglada. Sous licence EUPL 1.2 (licence publique de l'Union européenne). Les composants tiers conservent leurs propres licences.

## Crédits
Direction humaine du projet : Manuel Barrera Anglada (initiative, exigences, décisions et acceptation). Assistance par intelligence artificielle : Claude (Anthropic) pour le développement et les tests du code ; ChatGPT (OpenAI) pour la définition conceptuelle et la relecture. Les systèmes d'IA ne figurent pas comme auteurs.
