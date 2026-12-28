const $ = selector => document.querySelector(selector)
const search = $('.heading input[type=search]')
const root = search ? '../' : './'
const mode = $('select')
const task = $('textarea')
const files = $('input[type=file]')
const statusLine = $('main [role=status]')
const cards = [...document.querySelectorAll('.task')]
let nameHint = ''
function filter(){
  if(!search) return
  const phrase = search.value.trim().toLocaleLowerCase('pl')
  for(const card of cards){
    card.hidden = (mode.selectedIndex !== 0 && +card.dataset.mode !== mode.selectedIndex)
      || !card.textContent.toLocaleLowerCase('pl').includes(phrase)
  }
  $('#empty').hidden = cards.some(card=>!card.hidden)
}
if(search){
  const n = Number(new URLSearchParams(location.search).get('mode'))
  if([1,2,3,4].includes(n)) mode.selectedIndex=n
  search.oninput=mode.onchange=filter
  filter()
}
for(const card of cards) card.onclick=()=>{
  nameHint=card.textContent.trim()
  task.value=card.dataset.prompt
  mode.selectedIndex=+card.dataset.mode
  filter()
  task.focus()
}
$('#add').onclick=()=>location.href=root+'kreator/index.html#new'
$('#attach').onclick=()=>files.click()
files.onchange=()=>{
  $('#files').replaceChildren()
  if(!files.files.length) return
  const clear=document.createElement('button')
  clear.type='button'
  clear.textContent=Array.from(files.files,f=>f.name).join(', ')+' ×'
  clear.onclick=()=>{files.value='';clear.remove()}
  $('#files').append(clear,'W szkicu zapiszą się tylko nazwy plików.')
}
$('#mic').onclick=()=>{
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Speech){statusLine.textContent='Ta przeglądarka nie obsługuje dyktowania.';return}
  if(!confirm('Rozpoznawanie mowy może przesłać nagranie do dostawcy przeglądarki. Rozpocząć?')) return
  const speech=new Speech()
  speech.lang='pl-PL'
  speech.onresult=e=>{
    task.value=(task.value+' '+e.results[0][0].transcript).trim().slice(0,500)
    statusLine.textContent=''
  }
  speech.onerror=()=>statusLine.textContent='Nie udało się rozpoznać mowy. Sprawdź dostęp do mikrofonu.'
  speech.onend=()=>{if(statusLine.textContent==='Słucham…')statusLine.textContent=''}
  statusLine.textContent='Słucham…'
  speech.start()
}
task.oninput=()=>task.setCustomValidity('')
task.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}
}
$('#close').onclick=()=>$('dialog').close()
$('form').onsubmit=e=>{
  e.preventDefault()
  if(!task.value.trim()){task.setCustomValidity('Wpisz polecenie');task.reportValidity();return}
  const draft={name:nameHint,category:mode.value,task:task.value.trim(),files:Array.from(files.files,f=>f.name)}
  saveMessage(draft)
  task.value=''
  files.value=''
  files.onchange()
  nameHint=''
  task.focus()
}
function preview(draft){
  $('pre').textContent=[draft.category,draft.task,...draft.files].join('\n')
  $('#download').href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(draft,null,2))
  $('#edit').href=root+'kreator/index.html#'+new URLSearchParams({task:draft.task,name:draft.name,mode:draft.mode||1})
  $('dialog').showModal()
}
