// Portfolio: tema accessibilità e lingua (italiano / inglese), salvati nel browser
(function () {
    var root = document.documentElement;

    /* ---------- Tema accessibilità ---------- */
    var themeBtn = document.getElementById("themeSwitch");
    function applicaTema(accessibile) {
        root.setAttribute("data-theme", accessibile ? "accessibile" : "standard");
        if (themeBtn) themeBtn.setAttribute("aria-checked", String(accessibile));
    }
    if (themeBtn) {
        applicaTema(root.getAttribute("data-theme") === "accessibile");
        themeBtn.addEventListener("click", function () {
            var attivo = themeBtn.getAttribute("aria-checked") !== "true";
            applicaTema(attivo);
            try { localStorage.setItem("tema", attivo ? "accessibile" : "standard"); } catch (e) { }
        });
    }

    /* ---------- Schede Competenze / Obiettivi ----------
       Schema ARIA "tabs": frecce sinistra/destra, Home e Fine. Senza JavaScript
       restano visibili entrambi i pannelli e il selettore è nascosto. */
    (function () {
        var lista = document.getElementById("skillsTabs");
        if (!lista) return;
        var tabs = Array.prototype.slice.call(lista.querySelectorAll(".tab"));
        lista.setAttribute("role", "tablist");
        lista.hidden = false;

        function seleziona(tab, sposta) {
            tabs.forEach(function (t) {
                var attiva = t === tab;
                var pannello = document.getElementById(t.getAttribute("data-panel"));
                t.setAttribute("aria-selected", String(attiva));
                t.tabIndex = attiva ? 0 : -1;
                pannello.hidden = !attiva;
            });
            if (sposta) tab.focus();
        }

        tabs.forEach(function (t, i) {
            var pannello = document.getElementById(t.getAttribute("data-panel"));
            t.setAttribute("role", "tab");
            t.setAttribute("aria-controls", pannello.id);
            pannello.setAttribute("role", "tabpanel");
            pannello.setAttribute("aria-labelledby", t.id);
            pannello.tabIndex = 0;
            t.addEventListener("click", function () { seleziona(t, false); });
            t.addEventListener("keydown", function (e) {
                var n = null;
                if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
                else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
                else if (e.key === "Home") n = 0;
                else if (e.key === "End") n = tabs.length - 1;
                if (n !== null) { e.preventDefault(); seleziona(tabs[n], true); }
            });
        });
        seleziona(tabs[0], false);
    })();

    /* ---------- Lingua ----------
       Il testo italiano è quello scritto nell'HTML: qui sotto c'è solo il dizionario
       italiano -> inglese. Il testo originale viene ricordato per poter tornare indietro. */
    var EN = {
        "Vai al contenuto": "Skip to content",
        "Navigazione principale": "Main navigation",
        "Lisa Irene Sciacca, torna all'inizio": "Lisa Irene Sciacca, back to top",
        "Lisa Irene Sciacca, torna alla home": "Lisa Irene Sciacca, back to home",
        "Progetti": "Projects",
        "Contatti": "Contact",
        "Tema accessibilità (alto contrasto)": "Accessibility theme (high contrast)",
        "Accessibilità": "Accessibility",
        "Sono Lisa Irene Sciacca, studentessa Full Stack AI Developer. Costruisco web app con una cura particolare per accessibilità e UX/UI, e mi piace lavorare in gruppo.":
            "I'm Lisa Irene Sciacca, a Full Stack AI Developer student. I build web apps with special care for accessibility and UX/UI, and I enjoy working in a team.",
        "Ritratto di Lisa Irene Sciacca": "Portrait of Lisa Irene Sciacca",
        "Competenze e obiettivi": "Skills and goals",
        "Competenze": "Skills",
        "Obiettivi": "Goals",
        "Sviluppo": "Development",
        "Programmazione": "Programming",
        "HTML semantico e CSS responsive": "Semantic HTML and responsive CSS",
        "JavaScript e programmazione a oggetti": "JavaScript and object-oriented programming",
        "Git e GitHub": "Git and GitHub",
        "Accessibilità e UX/UI": "Accessibility and UX/UI",
        "Interfacce chiare e navigabili da tastiera": "Clear interfaces, navigable by keyboard",
        "Contrasto e leggibilità": "Contrast and readability",
        "Cura dei dettagli visivi": "Attention to visual detail",
        "Lavoro di squadra": "Teamwork",
        "Collaborazione su repository condivisi": "Collaboration on shared repositories",
        "Team leader in un progetto di gruppo": "Team leader on a group project",
        "Inglese B2": "English B2",
        "Diventare Full Stack AI Developer": "Become a Full Stack AI Developer",
        "Individuare e risolvere i bug più in fretta": "Find and fix bugs faster",
        "Migliorare la qualità del codice": "Improve code quality",
        "Orchestrare agenti AI": "Orchestrate AI agents",
        "Migliorare nel prompting": "Get better at prompting",
        "Crescere nella gestione del team": "Grow in team management",
        "Coordinare progetti più grandi": "Coordinate larger projects",
        "Contattami": "Get in touch",
        "Hai un progetto, un'opportunità o vuoi solo salutare? Scrivimi, ti rispondo volentieri.":
            "Have a project, an opportunity, or just want to say hi? Write to me, I'm happy to reply.",
        "Scrivimi una mail": "Send me an email",
        "I miei profili social": "My social profiles",
        "GitHub (si apre in una nuova scheda)": "GitHub (opens in a new tab)",
        "LinkedIn (si apre in una nuova scheda)": "LinkedIn (opens in a new tab)",
        "Discord (si apre in una nuova scheda)": "Discord (opens in a new tab)",
        "Questa pagina è in costruzione: presto qui troverai tutti i miei progetti.":
            "This page is under construction: all my projects will be here soon.",
        "Torna alla home": "Back to home",
        "Esperienze": "Experience",
        "Corso Full Stack AI Developer": "Full Stack AI Developer course",
        "In corso, fine prevista a marzo 2027.": "Ongoing, expected to finish in March 2027.",
        "Attività autonoma": "Self-employed",
        "Gestione dei social media e dei clienti per creator d'arte.": "Managing social media and clients for art creators.",
        "Lavoro svolto in lingua inglese.": "Work carried out in English.",
        "Assistente": "Assistant",
        "Dialogatrice": "Face-to-face fundraiser",
        "Unicef, Torino": "Unicef, Turin",
        "Diploma tecnico in Ragioneria e programmazione": "Technical diploma in Accounting and Programming",
        "Progetti | Lisa Irene Sciacca": "Projects | Lisa Irene Sciacca"
    };
    for (var n = 1; n <= 6; n++) {
        EN["Anteprima del progetto " + n] = "Preview of project " + n;
    }

    var ATTRIBUTI = ["aria-label", "alt"];
    var langBtn = document.getElementById("langSwitch");
    var originali = []; // { el, attr, it }

    function norm(t) { return t.replace(/\s+/g, " ").trim(); }

    // Raccoglie una volta sola i testi italiani traducibili
    function raccogli() {
        document.querySelectorAll("body *").forEach(function (el) {
            if (el.children.length === 0 && el !== langBtn && EN[norm(el.textContent)]) {
                originali.push({ el: el, attr: null, it: el.textContent });
            }
            ATTRIBUTI.forEach(function (a) {
                var v = el.getAttribute(a);
                if (el !== langBtn && v && EN[norm(v)]) originali.push({ el: el, attr: a, it: v });
            });
        });
        originali.push({ el: document, attr: "title", it: document.title });
    }

    function applicaLingua(lingua) {
        var inglese = lingua === "en";
        root.setAttribute("lang", inglese ? "en" : "it");
        originali.forEach(function (o) {
            var valore = inglese && EN[norm(o.it)] ? EN[norm(o.it)] : o.it;
            if (o.attr === "title") document.title = valore;
            else if (o.attr) o.el.setAttribute(o.attr, valore);
            else o.el.textContent = valore;
        });
        if (langBtn) {
            // Evidenzia la lingua attiva (IT / EN)
            langBtn.querySelector('[data-l="it"]').classList.toggle("attiva", !inglese);
            langBtn.querySelector('[data-l="en"]').classList.toggle("attiva", inglese);
            langBtn.setAttribute("lang", inglese ? "it" : "en");
            // Il nome accessibile inizia col testo visibile ("IT / EN"), come richiesto da WCAG 2.5.3
            langBtn.setAttribute("aria-label", inglese ? "IT / EN: passa all'italiano" : "IT / EN: switch to English");
        }
    }

    raccogli();
    var salvata = "it";
    try { salvata = localStorage.getItem("lingua") || "it"; } catch (e) { }
    applicaLingua(salvata);

    if (langBtn) {
        langBtn.addEventListener("click", function () {
            var prossima = root.getAttribute("lang") === "en" ? "it" : "en";
            applicaLingua(prossima);
            try { localStorage.setItem("lingua", prossima); } catch (e) { }
            // Avvisa gli screen reader che la lingua è cambiata
            var annuncio = document.getElementById("annuncio");
            if (annuncio) {
                annuncio.setAttribute("lang", prossima);
                annuncio.textContent = prossima === "en" ? "Language changed: English" : "Lingua cambiata: italiano";
            }
        });
    }
})();
