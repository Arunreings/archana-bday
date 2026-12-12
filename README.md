# Birthday portfolio

## Run locally
    python -m http.server 8000
Open http://localhost:8000 (or use VS Code Live Server). The camera needs localhost or HTTPS.

## Personalise
Edit `js/content.js`. Put photos in `assets/images/` and MP3s in `assets/music/`, matching the file names.

## Fix one section
Each feature has its own file in `js/`; its styles are under a matching heading in `css/style.css`.

## Deploy (later)
    git init && git add . && git commit -m "Birthday site" && git branch -M main
    git remote add origin <your-repo-url> && git push -u origin main
On GitHub: Settings > Pages > Deploy from a branch > main / root.
The published site is public, so avoid private details.
