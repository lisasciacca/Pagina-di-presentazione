🇮🇹 Italiano | [🇬🇧 English](README.en.md)

# PAGINA DI PRESENTAZIONE - Portfolio personale

Questa repository contiene il codice sorgente del portfolio personale di **Lisa Irene Sciacca**, studentessa del corso Full Stack AI Developer. Il sito è una pagina unica che presenta chi sono, le mie competenze e i miei obiettivi, le esperienze, i progetti e i contatti. È pensato per chi vuole conoscere il mio percorso e per chi corregge il progetto del corso, ed è disponibile in italiano e in inglese con un tema ad alta leggibilità.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white) ![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=flat-square&logo=googlefonts&logoColor=white)

---

> 🟡 **Stato del progetto:** home completa e funzionante; la pagina `progetti.html` è ancora in costruzione e i link a email e Discord sono segnaposto. Questo file viene aggiornato a mano a mano che il progetto viene realizzato.

## 📑 Indice

- [Funzionalità](#-funzionalità)
- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Architettura, Responsive Design e Media Query](#-architettura-responsive-design-e-media-query)
- [Albero del dom](#-albero-del-dom)
- [Come funziona](#-come-funziona)
- [Aspetto grafico](#-aspetto-grafico)
- [Extra e dettagli](#-extra-e-dettagli)
- [Convenzioni di codice](#-convenzioni-di-codice)
- [FAQ](#-faq)
- [Risoluzione dei problemi](#-risoluzione-dei-problemi)
- [Realizzato da](#-realizzato-da)

### ✨ Funzionalità

Il sito è scritto in HTML, CSS e JavaScript nativo, senza framework né fasi di build:

- **Hero**: titolo "Welcome" molto grande, breve presentazione, due pulsanti verso Progetti e Contatti e la mia foto dentro una finestra ad arco.
- **Competenze e obiettivi**: due pannelli con griglia a colonne, selezionabili con delle tab (pattern ARIA `tablist`) navigabili anche con le frecce, `Home` e `Fine`.
- **Esperienze**: timeline (`ol.timeline`) con le esperienze di studio e di lavoro, dalla più recente alla più vecchia.
- **Progetti**: sei card segnaposto in griglia (3 colonne su desktop, 2 su mobile) con zoom dell'immagine e nome del progetto all'hover; il link porta a `progetti.html`.
- **Contatti**: pulsante `mailto:` e icone verso GitHub, LinkedIn e Discord.
- **Cambio lingua IT / EN**: traduzione lato client del testo, degli `aria-label`, degli `alt` e dei `title`, con scelta ricordata nel `localStorage`.
- **Tema accessibile**: interruttore (`role="switch"`) con alto contrasto, testo più grande e bordi più spessi.
- **Accessibilità da tastiera e screen reader**: skip link, focus ben visibile, sezioni etichettate con `aria-labelledby` e annuncio del cambio lingua con `aria-live`.

## 🛠️ Tecnologie Utilizzate

- **HTML5**: Struttura semantica (`header`, `nav`, `main`, `section`, `figure`, `footer`) e attributi ARIA.
- **CSS3**: Custom properties, colori in OKLCH, Grid, Flexbox, `clamp()`, media query e temi tramite `data-theme`.
- **JavaScript (ES6+)**: Tema, tab e traduzione, senza librerie.
- **Google Fonts**: Atkinson Hyperlegible Next (400, 500, 700) e Cormorant Garamond (600, 700).

## 🚀 Come Eseguire il Progetto Locale

1. **Clona il repository**:
   ```bash
   git clone https://github.com/lisasciacca/Pagina-di-presentazione.git
   ```

2. **Apri il sito**:
   Apri `index.html` nel browser oppure usa un'estensione come **Live Server** su VS Code. Non serve installare nulla. I font vengono caricati da Google Fonts, quindi serve la connessione a internet per vederli.

---

## 📁 Struttura del progetto

```text
.
├── css/
│   └── style.css                 stile, variabili, temi e media query
├── img/
│   ├── MyPhoto.png               foto nella finestra ad arco
│   ├── logo-placeholder.svg      logo segnaposto dell'header
│   ├── progetto-placeholder.svg  immagine segnaposto delle card progetto
│   └── sfondoLuna.jpg            immagine al momento non utilizzata
├── js/
│   └── script.js                 tema, tab e cambio lingua
├── index.html                    pagina principale (one-page)
├── progetti.html                 pagina progetti, in costruzione
└── README.md                     documentazione del progetto
```

---

## 📱 Architettura, Responsive Design e Media Query

L'architettura è **one-page** per la home, con una seconda pagina (`progetti.html`) ancora vuota. Il layout è fluido: titoli e spaziature usano `clamp()` e unità relative, e i breakpoint sono pochi:

- **Mobile (≤720px)**: tutto centrato, hero su una colonna, griglia progetti a 2 colonne, navbar con Progetti e Contatti.
- **Tablet (721px - 900px)**: navbar nascosta (restano logo e strumenti), hero su due colonne, competenze su 2 colonne.
- **Desktop (>900px)**: competenze su 3 colonne, griglia progetti a 3 colonne.

Altre media query: `(hover: none)` per mostrare il nome dei progetti anche senza hover e `prefers-reduced-motion: reduce` per disattivare le animazioni.

---

## 🌳 Albero del dom

* **`<body>`**:
  * `a.skip-link`: Link "Vai al contenuto" verso `#main`.
  * **`<header class="site-header">`**:
    * `a.logo`, `<nav>` con Progetti e Contatti (nascosta da 721px in su) e `.header-tools` con `#langSwitch` e `#themeSwitch`.
  * **`<main id="main">`**:
    * **Hero (`#hero`)**: `h1#hero-title`, `.hero-lead`, `.hero-actions` con i due pulsanti e `figure.arch` con la foto.
    * **Competenze (`#competenze`)**: `#skillsTabs` (tab, nascoste finché non parte il JS), `#panel-competenze` e `#panel-obiettivi`.
    * **Esperienze (`#esperienze`)**: `ol.timeline` con sei voci.
    * **Progetti (`#progetti`)**: `ul.projects-grid` con sei `a.project` verso `progetti.html`.
    * **Contatti (`#contatti`)**: invito, pulsante `mailto:` e link ai social.
  * **`<footer>`**
  * `p#annuncio`: Messaggio `aria-live`, visibile solo agli screen reader (`.sr-only`).

---

## ⚙️ Come funziona

Il file `js/script.js` è un'unica funzione auto-eseguita divisa in tre parti:

1. **Tema**: `applicaTema()` imposta `data-theme` su `<html>` (`standard` o `accessibile`) e aggiorna `aria-checked` di `#themeSwitch`. La scelta è salvata nel `localStorage` con la chiave `tema`. Uno script nell'`<head>` la applica prima del rendering per evitare lampeggi, e se non c'è una scelta salvata usa il tema accessibile quando il sistema chiede più contrasto (`prefers-contrast: more`).
2. **Tab Competenze / Obiettivi**: le tab sono nascoste di default e il JS le mostra, quindi senza JavaScript restano visibili entrambi i pannelli. Gestisce click, frecce, `Home` e `Fine`, il `tabindex` mobile e l'attributo `hidden` dei pannelli.
3. **Cambio lingua**: il testo italiano resta nell'HTML. Il dizionario `EN` associa a ogni frase italiana la traduzione inglese; `raccogli()` salva i testi originali di elementi, `aria-label`, `alt` e `title`, e `applicaLingua()` li sostituisce o li ripristina. La scelta è salvata nel `localStorage` con la chiave `lingua` e annunciata in `#annuncio`.

---

## 🎨 Aspetto grafico

Il tema standard è chiaro e delicato, con sfondo quasi bianco dai riflessi lilla, testo viola scuro e due accenti: un viola intenso (`oklch(48% 0.2 300)`) e un rosa (`oklch(72% 0.14 350)`). Tutti i colori sono in OKLCH e definiti come variabili CSS. Il tema accessibile passa a nero, bianco e giallo (`oklch(90% 0.18 100)`) con ciano come secondo accento, aumenta la scala del testo (`--font-scale` 1.15) e ispessisce i bordi. Per i titoli, nel tema standard, si usa Cormorant Garamond, elegante e fiabesca; per il testo e per i titoli del tema accessibile, Atkinson Hyperlegible Next, pensato per la massima leggibilità. I pulsanti non hanno sfondo: sono link con sottolineatura che si espande all'hover e al focus.

---

## 💿 Extra e dettagli

- **Tema accessibile** Interruttore nell'header che porta contrasto elevato, testo più grande e bordi spessi; segue anche la preferenza di sistema. Gestito da html, css e js.
- **Cambio lingua IT / EN** Pulsante di testo discreto nell'header, con annuncio vocale del cambio. Gestito da html e js.
- **Sottolineatura animata sui pulsanti** La riga sotto i pulsanti si allunga all'hover e al focus da tastiera; nel tema accessibile è sempre visibile. Gestito da css.
- **Skip link e focus visibile** Link per saltare l'header e contorno ben evidente sugli elementi attivi. Gestito da html e css.
- **Animazioni ridotte** Con `prefers-reduced-motion` le animazioni vengono disattivate. Gestito da css.
- **Finestra ad arco** La foto è ritagliata dentro una cornice ad arco. Gestito da css.

---

## 📝 Convenzioni di codice

- **camelCase** per variabili e funzioni: `applicaTema()`, `applicaLingua()`.
- **UPPER_CASE** per i dati fissi, come il dizionario `EN` e l'elenco `ATTRIBUTI`.
- **JavaScript classico** (`var` e `function`) dentro una funzione auto-eseguita, con `try / catch` attorno al `localStorage`; niente `innerHTML`.
- **Nomi di classi e id** in minuscolo con trattino, come `skills-cols` e `hero-actions`; commenti in italiano.

---

## ❓ FAQ

**Come si cambia la lingua?**
Con il pulsante `IT / EN` in alto a destra. La scelta resta salvata nel browser.

**Come attivo il tema accessibile?**
Con l'interruttore accanto al pulsante della lingua. Se il sistema chiede più contrasto, il tema parte già attivo.

**Perché la pagina Progetti è vuota?**
È in costruzione: per ora le sei card sono segnaposto e portano tutte a `progetti.html`.

**Posso usare il sito senza JavaScript?**
Sì: il testo resta in italiano, il tema è quello standard e le sezioni Competenze e Obiettivi sono visibili insieme.

---

## 🔧 Risoluzione dei problemi

| Problema | Soluzione |
| :--- | :--- |
| I font non cambiano e i titoli sembrano di sistema | Controlla la connessione a internet (i font arrivano da Google Fonts) e ricarica forzando la cache con `Ctrl + Maiusc + R`. |
| La lingua o il tema non restano salvati | Il browser potrebbe bloccare il `localStorage` (navigazione privata o cookie disattivati): abilitalo per il sito. |
| Il pulsante email non apre nessun programma | Il link `mailto:` è ancora un segnaposto: sostituiscilo con il tuo indirizzo in `index.html`. |
| L'icona Discord non porta da nessuna parte | Il suo `href` è `#`: sostituiscilo con il tuo profilo. |
| Una frase resta in italiano con la lingua inglese | Manca nel dizionario `EN` di `js/script.js`: aggiungi la coppia italiano / inglese. |

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, HTML, CSS, JavaScript |
