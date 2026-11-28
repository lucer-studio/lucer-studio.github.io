# Lucer Studio - sito ufficiale

Sito vetrina statico di **Lucer Studio** con la pagina prodotto di **Lucer Wallpaper**.

- URL: <https://KQ118.github.io/lucer-studio/>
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

Il pacchetto ZIP **non** e' versionato (vedi `.gitignore`): va caricato come
asset di una Release GitHub con lo stesso nome usato dal sito.

1. **Releases > Draft a new release**
2. Tag: `v0.5.6` (titolo: `Lucer Wallpaper 0.5.6`)
3. Allega `LucerWallpaper-v0.5.6.zip`
4. Pubblica

Il pulsante "Scarica per Windows" in locale usa `downloads/LucerWallpaper-v0.5.6.zip`
(cosi' l'anteprima sul PC funziona). Alla pubblicazione va sostituito con l'URL
della Release:

```
https://github.com/KQ118/lucer-studio/releases/download/v0.5.6/LucerWallpaper-v0.5.6.zip
```

Quando esce una nuova versione, aggiorna tag, link in `index.html` e la riga
"Build" nella sezione Download.

## Personalizzazione

- **Colori**: variabili `:root` in cima a `styles.css`
  (fondo `#0a0c11`, accento `#5886ff`, testo `#e8ecf5`).
- **Nome prodotto**: costante `PRODUCT_NAME` in `script.js`.
- **Nome studio**: testi in `index.html`.

## Nota

Le immagini dell'interfaccia e del paesaggio voxel presenti sul sito sono
illustrazioni CSS concettuali, non screenshot acquisiti dall'app o dal gioco.
