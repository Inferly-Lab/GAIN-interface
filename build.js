const fs = require('node:fs')
const paths = {
  search:'M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0M16 16l6 6',
  plus:'M5 12h14M12 5v14',
  clip:'M5 9v7a7 7 0 0 0 14 0V6a5 5 0 0 0-10 0v9a2 2 0 0 0 4 0V7',
  mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM4 11a8 8 0 0 0 16 0M12 19v3m-3 0h6',
  up:'M12 19V5m-6 6 6-6 6 6',down:'M6 9l6 6 6-6',
  star:'M11 3Q10 11 2 12Q10 13 11 22Q12 13 20 12Q12 11 11 3ZM18 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  flow:'M4 2h5q2 0 2 2v5q0 2-2 2H4q-2 0-2-2V4q0-2 2-2ZM15 13h5q2 0 2 2v5q0 2-2 2h-5q-2 0-2-2v-5q0-2 2-2ZM6 11v4q0 2 2 2h5',
  tree:'M10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 7v5M5 16v-2q0-2 2-2h10q2 0 2 2v2M3 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  compass:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M8 16l2-6 6-2-2 6Z',
  chat:'M5 17Q-2 4 12 3C25 3 25 21 12 21L8 20 3 21Z',
  box:'M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10',
  refresh:'M4 11a8 8 0 0 1 14-5l2 2m0-5v5h-5M20 13a8 8 0 0 1-14 5l-2-2m0 5v-5h5',
  pulse:'M6 4h12q2 0 2 2v12q0 2-2 2H6q-2 0-2-2V6q0-2 2-2ZM4 12h3l3 4 5-8 3 4h2',
  file:'M6 3h9l5 5v11q0 2-2 2H6q-2 0-2-2V5q0-2 2-2ZM9 10h6m-6 4h4',
  bill:'M4 21V5q0-2 2-2h12q2 0 2 2v16l-3-2-3 2-2-2-3 2-2-2ZM9 9h6m-6 4h4',
  data:'M5 6a7 3 0 1 0 14 0a7 3 0 1 0-14 0M5 6v12a7 3 0 0 0 14 0V6M5 12a7 3 0 0 0 14 0',
  chart:'M2 15l7-7 4 4 9-9M4 18v3m4-7v7m4-5v5m4-7v7m4-11v11',
  arrow:'M6 18 18 6M6 6h12v12',right:'M5 12h14m-6-6 6 6-6 6'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
const categories = [['Generuj','Generate','star'],['Automatyzuj','Automate','flow'],['Integruj','Integrate','tree'],['Nawiguj','Navigate','compass']]
const items = [
 ['Chatbot firmowy','chat','Przygotuj odpowiedzi na pytania klientów na podstawie firmowego FAQ.'],
 ['Obsługa zamówień','box','Po złożeniu zamówienia sprawdź stan magazynu i przygotuj potwierdzenie.'],
 ['Synchronizacja danych','refresh','Porównaj kontakty w CRM i arkuszu. Wskaż duplikaty przed aktualizacją.'],
 ['Monitoring procesów','pulse','Wykryj opóźnione procesy i przygotuj zestawienie alertów.'],
 ['Tworzenie dokumentów','file','Przygotuj ofertę na podstawie briefu klienta.'],
 ['Obieg faktur','bill','Odczytaj kwoty i terminy płatności z faktur i przekaż je do akceptacji.'],
 ['Baza klientów','data','Połącz dane klientów ze sklepu i CRM według adresu e-mail.'],
 ['Raport sprzedaży','chart','Porównaj sprzedaż z poprzednim miesiącem i wskaż największe zmiany.']
]
for (const library of [false,true]) {
 const root = library?'../':'./'
 const cards = items.map(([name,key,prompt],i)=>`<button class="card task c${i%4}" data-mode="${i%4+1}" data-prompt="${prompt}"><span>${icon(key)}${icon('arrow')}</span>${name}</button>`).join('')
 const modes = categories.map(([name,en,key],i)=>`<a class="card mode c${i}" href="projekt/index.html?mode=${i+1}"><span><b>${en[0]}</b>${icon(key)}</span><div>${name}<small>${en}</small></div></a>`).join('')
 fs.writeFileSync('docs/'+(library?'projekt/':'')+'index.html',`<!doctype html>
<html lang="pl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${library?'Automatyzacje · ':''}gAIn</title>
<link rel="stylesheet" href="${root}style.css">
<script defer src="${root}app.js"></script>
<script defer src="${root}sidebar.js"></script></head>
<body>
<div class="sky" aria-hidden="true"><div class="nebula"></div></div>
<aside>
<details open>
<summary>${icon('chat')}Historia czatów ${icon('down')}</summary>
<button id="newChat">${icon('plus')}Nowy czat</button>
<input id="lookup" type="search" aria-label="Szukaj w czatach" placeholder="Szukaj w czatach…" autocomplete="off">
<div class="results"></div>
<p id="no-results" role="status"></p>
<p id="storageError" role="alert"></p>
</details>
</aside>
<main>
<header><a href="${root}index.html" aria-label="gAIn – strona główna"><img src="${root}logo/puls.svg" alt="gAIn"></a>
<p>Twój asystent</p></header>
${library?'<div class="links"><a href="../index.html">← Start</a><a href="../kreator/index.html">Moje automatyzacje ↗</a></div>':''}
<section id="thread" aria-label="Wiadomości" hidden></section>
<form>
<textarea required aria-label="Polecenie" placeholder="Co dzisiaj zrobimy?" maxlength="500"></textarea>
<div id="files"></div>
<div class="tools">
<button type="button" id="add" title="Nowy szkic" aria-label="Nowy szkic">${icon('plus')}</button>
<button type="button" id="attach" title="Dodaj pliki" aria-label="Dodaj pliki">${icon('clip')}</button>
<input type="file" multiple hidden>
<button type="button" id="mic" title="Dyktuj" aria-label="Dyktuj">${icon('mic')}</button>
<label><select aria-label="Tryb"><option>gAIn</option>${categories.map(([name])=>'<option>'+name+'</option>').join('')}</select>${icon('down')}</label>
<button class="submit" aria-label="Wyślij wiadomość" title="Wyślij wiadomość">${icon('up')}</button>
</div></form>
<p role="status"></p>
${library?'':'<nav class="grid">'+modes+'</nav>'}
<section id="lista"><div class="heading"><h1>Twoje automatyzacje</h1>
${library?'<input type="search" placeholder="Szukaj…" aria-label="Szukaj automatyzacji">':'<a href="projekt/index.html">Wszystkie '+icon('right')+'</a>'}</div>
<div class="grid">${cards}</div><p id="empty" hidden>Brak wyników. Zmień tryb lub wyszukiwaną frazę.</p></section>
<dialog><button id="close" aria-label="Zamknij">×</button><h2>Szkic automatyzacji</h2><pre></pre><a id="edit">Otwórz kreator</a> <a id="download" download="gain.json">Pobierz JSON</a></dialog>
</main></body></html>\n`)
}

// Powtarzalny układ gwiazd, bez losowania przy każdym odświeżeniu.
let seed = 419
function random() {
  seed = seed * 16807 % 2147483647
  return seed / 2147483647
}
const stars = Array.from({length:110}, () =>
  `<circle cx="${Math.floor(random()*640)}" cy="${Math.floor(random()*480)}" r="${(0.45+random()**3).toFixed(2)}" opacity="${(0.25+random()*.7).toFixed(2)}"/>`
)
fs.writeFileSync('docs/stars.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" fill="#cfe4ff">${stars.join('')}</svg>`)
