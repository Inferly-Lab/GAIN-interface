const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
for(const dir of ['docs','docs/projekt','docs/kreator']) test(dir,()=>{
  const html=fs.readFileSync(dir+'/index.html','utf8')
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g))
    assert.ok(fs.existsSync(path.join(dir,url.split('?')[0])),url)
  for(const [,js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(js)
  if(dir!=='docs/kreator')assert.equal(html.match(/card task/g).length,8)
})
test('Filtrowanie, szablon i eksport',()=>{
  const elements={}
  const get=k=>elements[k]??={value:'',replaceChildren(){},files:[],focus(){},showModal(){}}
  const cards=[1,2].map(mode=>({dataset:{mode,prompt:'Zadanie'},textContent:'Karta '+mode}))
  let sent
  const context={saveMessage:d=>{sent=d},
    document:{querySelector:get,querySelectorAll:()=>cards},URLSearchParams,location:{search:'?mode=2'}
  }
  vm.runInNewContext(fs.readFileSync('docs/app.js','utf8'),context)
  assert.deepEqual(cards.map(c=>c.hidden),[true,false])
  cards[1].onclick()
  get('form').onsubmit({preventDefault(){}})
  context.preview({...sent,mode:2})
  assert.equal(JSON.parse(decodeURIComponent(get('#download').href.split(',')[1])).task,'Zadanie')
  assert.match(get('#edit').href,/mode=2/)
})
test('Historia czatów, wyszukiwanie, ponowne otwarcie i usuwanie',()=>{
  let saved
  function load(){
    function element(){
      return {value:'',children:[],append(...nodes){this.children.push(...nodes)},
        replaceChildren(){this.children=[]},setAttribute(){},focus(){},scrollIntoView(){},
        onchange(){},setCustomValidity(){}}
    }
    const els={}
    const $=key=>els[key]??=element()
    const ctx={$,document:{createElement:element},window:{matchMedia:()=>({addEventListener(){}})},
      localStorage:{getItem:()=>saved,setItem:(_,s)=>saved=s},confirm:()=>true,
      mode:{selectedIndex:1},task:element(),files:element(),filter(){}}
    vm.runInNewContext(fs.readFileSync('docs/sidebar.js','utf8'),ctx)
    return {$,send:task=>ctx.saveMessage({task,files:[]})}
  }
  const first=load()
  first.send('Raport')
  first.send('Obsługa zamówień')
  first.$('#newChat').onclick()
  first.send('Faktury')
  const {$,send}=load()
  const rows=$('.results')
  assert.equal(rows.children.length,2)
  $('#lookup').value='zamowien'
  $('#lookup').oninput()
  assert.equal(rows.children.length,1)
  rows.children[0].children[0].onclick()
  assert.equal($('#thread').children.length,2)
  send('Kontynuacja')
  assert.equal(JSON.parse(saved)[0].messages.length,3)
  rows.children[0].children[1].onclick()
  assert.equal(JSON.parse(saved).length,1)
})
