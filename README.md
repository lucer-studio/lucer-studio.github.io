# Lucer Studio - sito ufficiale

Sito vetrina statico di **Lucer Studio** con la pagina prodotto di **Lucer Wallpaper**.

- URL: <https://kq118.github.io/lucer-studio/>
- Hosting: GitHub Pages (deploy automatico a ogni push su `main`)
- Nessun build step: solo HTML, CSS e JavaScript

## Struttura

| File | Contenuto |
| --- | --- |
| `index.html` | Struttura e testi del sito |
| `styles.css` | Grafica, layout responsive e animazioni (variabili in `:root`) |
| `script.js` | Menu, animazioni, finestra progetto, nome prodotto (`PRODUCT_NAME`) |
| `favicon.svg` | Icona del sito |
| `404.html` | Pagina di errore |
| `robots.txt` | Regole per i motori di ricerca |
| `.github/workflows/pages.yml` | Deploy automatico su GitHub Pages |

## Anteprima in locale

Apri `index.html` con Chrome, Edge o Firefox. In alternativa, dalla cartella:

```powershell
python -m http.server 8080
```

poi visita <http://localhost:8080>.

## Deploy

Il workflow `.github/workflows/pages.yml` pubblica il sito a ogni push su `main`.
In GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.

## Download dell'app

L'installer **non** e' versionato (vedi `.gitignore`): va caricato come asset di
una Release GitHub. Il nome del file e' fisso, cosi' il link non cambia mai.

1. **Releases > Draft a new release**
2. Tag: `v0.5.6` (titolo: `Lucer Wallpaper 0.5.6`)
3. Allega `LucerWallpaper-Setup.exe` (prodotto da `setup.bat`)
4. Pubblica

Il pulsante "Scarica per Windows" in locale usa `downloads/LucerWallpaper-Setup.exe`
(cosi' l'anteprima sul PC funziona). Alla pubblicazione va sostituito con l'URL
"ultima release", valido per tutte le versioni:

```
https://github.com/lucer-studio/kq118.github.io/lucer-studio/releases/latest/download/LucerWallpaper-Setup.exe
```

Quando esce una nuova versione basta caricare il nuovo setup nella nuova Release
e aggiornare la riga "Build" nella sezione Download: il link resta lo stesso.

La versione portatile (ZIP, con `portable.txt`) resta un'opzione secondaria e si
crea con `dist.bat` nel progetto dell'app.

## Personalizzazione

- **Colori**: variabili `:root` in cima a `styles.css`
  (fondo `#0a0c11`, accento `#5886ff`, testo `#e8ecf5`).
- **Nome prodotto**: costante `PRODUCT_NAME` in `script.js`.
- **Nome studio**: testi in `index.html`.

## Nota

Le immagini dell'interfaccia e del paesaggio voxel presenti sul sito sono
illustrazioni CSS concettuali, non screenshot acquisiti dall'app o dal gioco.
