#!/usr/bin/env bash
# Propaga le modifiche lungo la catena dei checkpoint (checkpoint/NN = modulo NN fatto):
#   main → checkpoint/01-git-bash → checkpoint/02-html-css → … → checkpoint/07-testing
#
# Uso:
#   scripts/propaga.sh                      # parte da main
#   scripts/propaga.sh checkpoint/03-database   # parte dalla branch indicata
#
# Ogni branch viene unita (merge) nella successiva. Se c'è un conflitto lo script
# si ferma: risolvilo, fai commit e rilancia lo script dalla branch indicata.
# Lo script lavora solo in locale: la pubblicazione (git push) resta manuale.
set -euo pipefail

CATENA=(
  main
  checkpoint/01-git-bash
  checkpoint/02-html-css
  checkpoint/03-database
  checkpoint/04-javascript
  checkpoint/05-nodejs
  checkpoint/06-react
  checkpoint/07-testing
)

partenza="${1:-main}"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Ci sono modifiche non salvate: fai commit (o git stash) prima di propagare." >&2
  exit 1
fi

trovata=false
for branch in "${CATENA[@]}"; do
  [ "$branch" = "$partenza" ] && trovata=true
done
if ! $trovata; then
  echo "La branch '$partenza' non fa parte della catena:" >&2
  printf '  %s\n' "${CATENA[@]}" >&2
  exit 1
fi

iniziale=$(git branch --show-current)
precedente=""
aggiornate=()

for branch in "${CATENA[@]}"; do
  if [ -z "$precedente" ]; then
    [ "$branch" = "$partenza" ] && precedente=$branch
    continue
  fi
  if ! git show-ref --verify --quiet "refs/heads/$branch"; then
    echo "· $branch non esiste ancora: mi fermo qui."
    break
  fi
  if git merge-base --is-ancestor "$precedente" "$branch"; then
    echo "· $branch contiene già $precedente"
  else
    echo "→ unisco $precedente in $branch"
    git switch --quiet "$branch"
    if ! git merge --no-edit --quiet "$precedente"; then
      echo >&2
      echo "Conflitto unendo $precedente in $branch." >&2
      echo "Risolvi i conflitti, fai commit e poi rilancia:" >&2
      echo "  scripts/propaga.sh $branch" >&2
      exit 1
    fi
    aggiornate+=("$branch")
  fi
  precedente=$branch
done

git switch --quiet "$iniziale"

if [ ${#aggiornate[@]} -eq 0 ]; then
  echo "Tutto già allineato."
else
  echo
  echo "Branch aggiornate: ${aggiornate[*]}"
  echo "Pubblica quelle già visibili agli studenti con: git push studenti <branch>"
fi
