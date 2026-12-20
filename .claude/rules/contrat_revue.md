# Contrat de tâche multi-modèles — Tyma Makeup Artist (neutre : valable pour tout modèle)

## Tâche
Revue de code ou de contenu du site (Next.js 15, TypeScript, Tailwind, Framer Motion) avant modification.

## Entrées
- Périmètre : `app/layout.tsx`, `app/globals.css`, `app/page.tsx` (~1083 lignes : citer les lignes exactes).
- Règles du projet : `CLAUDE.md` (Hard Rules) et `.claude/rules/hard-rules.md` si présent.
- Aucune donnée réelle, clé ou token n'est fourni : tout ce qui en dépend est « non vérifié ».

## Règles non négociables
- Revue/recherche : lecture seule. Exécution : uniquement via `~/.claude/scripts/executer.sh` (staging), jamais sur l'original.
- Chaque remarque cite fichier:ligne ; sans ligne, elle est écartée. Statut : vérifié | non vérifié.
- Rien n'est appliqué tel quel : tri par la session principale (confirmé / fausse alerte / à nuancer), consigné par `journal_contre_avis.sh`.

## Points de vigilance propres au projet
- Nom : « Tyma Makeup Artist », jamais « Tyma Beauty ».
- Typo : Raleway weight 200 pour les headings (jamais 400+), jamais de serif, pas d'uppercase sur la nav.
- Palette et variables de `globals.css` respectées ; un seul CTA visible (WhatsApp flottant).
- SEO/JSON-LD de `layout.tsx` : signaler toute régression.
- Brahim met en ligne lui-même : ni publication ni déploiement.

## Sortie
Max 10 puces : bloquant / important / mineur. Format : `[fichier:Lx–Ly] titre — risque concret — règle concernée — vérifié | non vérifié`.

## Critère de réussite
Au moins 1 remarque confirmée au tri ; sinon noté dans `~/.claude/knowledge/usage/matrice_modeles.md`.

## Appel
`~/.claude/scripts/agy_review.sh <cible> .claude/rules/contrat_revue.md` ou `muse_review.sh` ; tri et corrections par Claude (Sonnet).
