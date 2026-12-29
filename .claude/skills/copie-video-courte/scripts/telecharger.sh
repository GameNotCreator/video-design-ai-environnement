#!/bin/sh
# usage : sh telecharger.sh <lien TikTok|Instagram|YouTube  ou  fichier.mp4> <dossier>
# Écrit ref.mp4, ref.wav et source.txt (lien, auteur, titre, date : pour les crédits). Une seule vidéo publique à la fois.
set -e
[ $# -eq 2 ] || { sed -n 2,3p "$0"; exit 2; }
mkdir -p "$2"; D=$2
if [ -f "$1" ]; then cp "$1" "$D/brut"; printf 'fichier fourni par le client\n' > "$D/source.txt"
else
  case "$1" in https://*) ;; *) echo "✗ ni un fichier, ni un lien https"; exit 2 ;; esac
  command -v yt-dlp >/dev/null || { echo "✗ yt-dlp absent : pip install -U yt-dlp"; exit 1; }
  JS=; command -v node >/dev/null && JS="--js-runtimes node"
  if ! yt-dlp $JS --no-playlist --no-warnings -f 'bv*+ba/b' --merge-output-format mp4 -o "$D/brut.%(ext)s" --print-to-file 'lien: %(webpage_url)s
auteur: %(uploader)s
titre: %(title).120s
date: %(upload_date)s' "$D/source.txt" "$1" 2> "$D/erreur.txt"; then
    tail -2 "$D/erreur.txt"
    case "$(cat "$D/erreur.txt")" in
      *"not a bot"*|*"Sign in"*|*"403"*|*"429"*|*"rate"*|*"login"*) echo "→ La plateforme refuse cette connexion (fréquent depuis un serveur, surtout YouTube). Ne pas contourner : demander au client le fichier, ou la commande sur son ordinateur :"; echo "  yt-dlp -o ref.mp4 \"$1\"" ;;
      *) echo "→ Mettre à jour (pip install -U yt-dlp) et réessayer une fois, sinon demander le fichier au client." ;;
    esac; exit 1
  fi
  rm -f "$D/erreur.txt"; mv "$D"/brut.* "$D/brut"
fi
# même image, cadence constante : sans ça, les numéros d'images ne veulent rien dire
F=$(ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$D/brut" | head -1)
[ -n "$F" ] || { echo "✗ pas d'image lisible"; exit 1; }
ffmpeg -v error -y -i "$D/brut" -map 0:v:0 -map 0:a:0? -r "$F" -c:v libx264 -crf 16 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 256k "$D/ref.mp4"
ffmpeg -v error -y -i "$D/brut" -vn -ar 48000 -c:a pcm_s16le "$D/ref.wav" 2>/dev/null || echo "! pas de son dans cette vidéo"
rm -f "$D/brut"; ffprobe -v error -show_entries stream=width,height,avg_frame_rate:format=duration -of default=nw=1 "$D/ref.mp4" | grep -v '0/0'; cat "$D/source.txt"; echo "✓ $D/ref.mp4"
