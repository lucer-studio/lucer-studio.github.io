# Lucer Studio - sito ufficiale

Sito vetrina statico di **Lucer Studio** con la pagina prodotto di **Lucer Wallpaper**.

- URL: <https://lucer-studio.github.io/>
- Hosting: GitHub Pages (deploy automatico a ogni push su `main`)
- Nessun build step: solo HTML, CSS e JavaScript

## Struttura

| File | Contenuto |
| --- | --- |
| `index.html` | Struttura e testi del sito |
| `styles.css` | Grafica, layout responsive e animazioni (variabili in `:root`) |
| `script.js` | Menu, orologio, selezione paesaggi e dati della release |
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

Pubblica una release stabile con il tag della versione e allega `LucerWallpaper-Setup.exe`.
Entrambi i pulsanti usano il collegamento permanente di GitHub Releases. La pagina ricava
versione e dimensione dal servizio pubblico GitHub, senza autenticazione. Se il servizio
non risponde, il link di download funziona comunque.

## Anteprima

I paesaggi sono illustrazioni originali disegnate da landscape.js nel browser.
L’orologio usa l’ora locale. La demo non modifica il desktop.
