const panel = $('aside details')
const compact = window.matchMedia('(max-width: 1000px)')
function layout(){ panel.open = !compact.matches }
layout()
compact.addEventListener('change', layout)

const lookup = $('#lookup')
const thread = $('#thread')
const storageKey = 'gain.chats.v1'
let chats = []
let active = null
let writable = true
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
  if (!Array.isArray(saved) || !saved.every(c=>Array.isArray(c.messages) && c.messages.length &&
    c.messages.every(m=>typeof m.task==='string' && Array.isArray(m.files)))) throw Error()
  chats = saved
} catch {
  writable=false
  $('#storageError').textContent='Historia jest dostępna tylko do zamknięcia strony.'
}

function normalizeText(text){
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').trim()
}
function button(label, className, action){
  const el=document.createElement('button')
  el.textContent=label
  el.className=className
  el.onclick=action
  return el
}
function renderHistory(){
  const phrase=normalizeText(lookup.value)
  const list=$('.results')
  list.replaceChildren()
  const matches=chats.filter(c=>c.messages.some(m=>normalizeText(m.task).includes(phrase)))
  $('#no-results').textContent=chats.length?'Brak pasujących czatów.':'Tutaj pojawią się Twoje rozmowy.'
  $('#no-results').hidden=matches.length>0
  for(const chat of matches){
    const row=document.createElement('div')
    row.className='chatRow'+(chat===active?' current':'')
    const title=chat.messages[0].task
    const open=button(title,'openChat',()=>selectChat(chat))
    open.title=title
    if(chat===active) open.setAttribute('aria-current','true')
    const remove=button('×','deleteChat',()=>{
      if(!confirm('Usunąć ten czat z historii?')) return
      chats=chats.filter(c=>c!==chat)
      persist()
      if(active===chat) selectChat(null)
      else renderHistory()
    })
    remove.setAttribute('aria-label','Usuń czat '+title)
    row.append(open,remove)
    list.append(row)
  }
}
function persist(){
  if(!writable) return
  try {
    localStorage.setItem(storageKey,JSON.stringify(chats))
    $('#storageError').textContent=''
  } catch {
    $('#storageError').textContent='Nie udało się zapisać zmian w historii.'
  }
}
function renderThread(){
  thread.replaceChildren()
  thread.hidden=!active
  for(const message of active?.messages || []){
    const bubble=document.createElement('div')
    const text=document.createElement('p')
    text.textContent=message.task
    bubble.append(text,button('Otwórz szkic ↗','draftLink',()=>preview(message)))
    thread.append(bubble)
  }
  thread.scrollTop=thread.scrollHeight
}
function selectChat(chat){
  active=chat
  task.value=''
  task.setCustomValidity('')
  nameHint=''
  files.value=''
  files.onchange()
  mode.selectedIndex=chat?.messages.at(-1).mode || 0
  filter()
  if(compact.matches) panel.open=false
  lookup.value=''
  renderHistory()
  renderThread()
  task.focus()
  $('form').scrollIntoView({block:'center'})
}
function saveMessage(draft){
  if(!active) active={messages:[]}
  active.messages.push({...draft,mode:mode.selectedIndex})
  chats=[active,...chats.filter(c=>c!==active)]
  lookup.value=''
  persist()
  renderHistory()
  renderThread()
}
lookup.oninput=renderHistory
lookup.onkeydown=e=>{
  if(e.key==='Enter') $('.openChat')?.click()
}
$('#newChat').onclick=()=>selectChat(null)
renderHistory()
