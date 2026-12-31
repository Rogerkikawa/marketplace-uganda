const tabs=[...document.querySelectorAll('.departments button')]
const sections=[...document.querySelectorAll('.department')]
function activate(index){
 tabs.forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)))
 sections.forEach((panel,i)=>panel.hidden=index!==i)
}
tabs.forEach((button,i)=>button.addEventListener('click',()=>activate(i)))
