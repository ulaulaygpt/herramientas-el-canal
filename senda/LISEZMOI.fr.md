# SENDA 0.6.1 beta · Organisateur d’accès et de ressources

Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

DOI 10.5281/zenodo.24650071 (identifiant réservé dans Zenodo ; il devient actif à la publication du dépôt).

Application constituée d'un seul fichier HTML qui réunit sur une page les liens et fichiers qu'une personne ou une organisation utilise au quotidien, classés par modules et consultables par recherche. La liste peut être modifiée dans un dossier personnel ou partagé (fichiers recursos.json et recursos.js, avec les révisions antérieures). Les 16 ressources initiales sont des exemples modifiables ou supprimables. La page n'envoie aucune donnée, ne contient aucun outil de mesure d'audience et fonctionne hors ligne. L'interface est en espagnol.

## Limites
- Sécurité : le fichier recursos.js s'exécute comme du code JavaScript ; toute personne pouvant écrire dans le dossier peut exécuter du code dans le navigateur de ceux qui ouvrent SENDA. Limitez le droit d'écriture.
- Aucune politique de sécurité du contenu (CSP) n'est incluse et l'outil ne protège pas contre les liens frauduleux (hameçonnage).
- La modification exige un navigateur permettant de choisir un dossier, comme Chrome ou Edge sur ordinateur. Pas d'édition simultanée.
- Régression automatisée avec Chrome 153 sous Linux ; le téléchargement autonome a été testé aussi avec les moteurs Firefox et WebKit sous Linux. Non testée avec les navigateurs Firefox ou Safari réels, de vrais appareils mobiles ni d'anciens navigateurs. Dossier simulé ; non testée sous Windows ni sur de vrais lecteurs réseau.

## Téléchargement et identité
Le bouton en bas de l’application génère, dans le navigateur et hors ligne, un fichier identique octet par octet au fichier publié (même SHA-256). Il faut un navigateur disposant de `DecompressionStream`. Le volet « Acerca de » (À propos) indique l’auteur, l’ORCID, le DOI, la notice Zenodo, la licence, la provenance et la documentation.

## Licence
© 2026 Manuel Barrera Anglada. Sous licence EUPL 1.2 (licence publique de l'Union européenne).

## Crédits
Direction humaine du projet : Manuel Barrera Anglada (initiative, exigences, décisions et acceptation). Assistance par intelligence artificielle : Claude (Anthropic) pour le développement et les tests du code ; ChatGPT (OpenAI) pour la définition conceptuelle et la relecture. Les systèmes d'IA ne figurent pas comme auteurs.
