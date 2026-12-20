# Goal actif

**Statut** : en cours (itération 1, 23/11/2026)

## Objectif
Identifier le style de mannequins de Tyma (@tymabeauty) et le comparer à celui de makeup artists et négafas populaires au Maroc, puis mettre à jour l'aperçu visuel avec photos et liens.

## Critère de fin
1. `design/recherche-modeles/analyse-comparative.md` : style Tyma vs ≥5 makeup artists vs ≥3 négafas (mannequins récurrentes, esthétique, points communs/écarts) + recommandation de profil.
2. ≥10 mannequins pros (pas actrices/influenceuses) listées avec lien Instagram ou portfolio, dans `candidates.csv`.
3. `apercu.html` régénérée : photos affichées (fichiers locaux téléchargés) + liens cliquables, 0 image cassée.

## Périmètre
Autorisé : `design/recherche-modeles/` (fichiers + dossier `photos/`), Apify (plafond 3 $), Chrome en lecture, comptes publics uniquement. Interdit : message à une mannequin, publication en ligne, commit/push, Opus, site Tyma, données privées.

## Budget
5 itérations, checkpoint à l'itération 3. Vérificateur : `controle-rendu-agent` (apercu.html) + comptage CSV/liens par commande.

## Journal
(vide)
- It.1 (23/11) : scraping fait (Apify ~1,5 $ cumulé). @tymabeauty : 40 posts, 0 mannequin pro — ce sont de vraies mariées clientes (photos de jour J, Casablanca). Collaborateurs récurrents = négafas, coiffeuses, photographes (voir `design/recherche-modeles/analyse-comparative.md`). Hashtags négafa/MUA scrapés (150 posts). Écart restant : photos locales, mannequins pros par compte, analyse écrite finale, apercu.html. Datasets Apify : Tyma `PaNlSTsTjRAEcT9RG`, hashtags négafa/MUA `7sJdnu1zJMTgR93Gh`.
- It.1 bis (23/11) : contacts mannequins pros/émergentes ajoutés (`contacts-mannequins.md`, `candidates.csv`, `apercu.html` régénérée avec photos locales). Brahim : « pas convaincant » → manque de profils + mauvais style (pas mariée/caftan) ; piste retenue : couturières/Caftan Week → modèles taguées + filtre Haiba caftan. Reprise détaillée : `design/recherche-modeles/memory/reprise.md`.
