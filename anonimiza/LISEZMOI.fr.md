# △ ANONIMIZA 0.9.4 bêta
**Pseudonymisation documentaire réversible · Protection documentaire locale.**

ANONIMIZA est une preuve de concept gratuite et indépendante d’El Canal. Le fichier `ANONIMIZA.html` s’ouvre dans un navigateur compatible, sans installation ni compte. Le traitement s’effectue localement : le contenu de vos documents n’est pas envoyé à nos serveurs.

## Utilisation
1. Ouvrez le fichier HTML et importez un DOCX, ODT, PDF textuel, TXT, HTML, ou collez le texte.
2. Relisez le document. Confirmez ou corrigez chaque remplacement. Une protection partielle n’est disponible que lorsqu’une règle le prévoit.
3. Enregistrez le document traité et le fichier de récupération chiffré `.anoeq`, protégé par une phrase secrète robuste. Si vous choisissez d’y inclure le fichier original, vous pourrez le télécharger lors de la récupération.
4. Si vous utilisez un service d’IA, conservez chaque balise complète. Ne transmettez ni la phrase secrète, ni le fichier de récupération, ni un rapport privé. Seules les balises reconnues peuvent être rétablies dans un document dérivé. Le rétablissement du texte ne restaure pas la mise en page d’origine.

## Limites
- La détection des noms sans titre ni libellé est incomplète. Des données peuvent rester visibles ou identifiables par le contexte. Relisez le texte entier avant tout partage, même sans avertissement.
- Les images, QR codes et PDF numérisés ne sont pas lus. Des éléments du document peuvent être omis ; du texte auparavant masqué peut devenir visible.
- Huit langues d’interface ; profils de détection anglais et français expérimentaux ; traductions non relues par des locuteurs natifs. Il n’y a ni garantie d’anonymisation irréversible, ni certification de conformité.
- F5n : essai indépendant sur données synthétiques, WebCrypto natif sous Chromium. Firefox, WebKit et les 2 153 cas historiques n’ont pas été retestés sur F5n. Voir `PRUEBAS.md` dans le ZIP de documentation.
- Logiciel bêta, sans garantie ni assistance technique. Contact et suggestions : contacto@elcanal.es. N’envoyez pas de documents confidentiels, mots de passe ou fichiers de récupération.

## Édition et intégrité
- HTML exact F5n : 3 678 595 octets.
- SHA-256 : `296f20715e0b2d4550595e804ce43668bc18c1cb201511be9795be2a0baddc92`.
- [Prépublication GitHub](https://github.com/ulaulaygpt/herramientas-el-canal/releases/tag/v0.9.4-beta) : le HTML distribué est identique.

- [DOI de la version](https://doi.org/10.5281/zenodo.24919073) · [DOI du concept (ensemble des versions)](https://doi.org/10.5281/zenodo.24650079).
- Le HTML contient le code exécuté par F5n. Le dossier [`fuente/`](fuente/README.md) est historique et ne permet pas de construire F5n.
