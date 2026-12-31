const root=document.documentElement
let dark=matchMedia('(prefers-color-scheme: dark)').matches
try{const prior=localStorage.getItem('marketplace-theme');if(prior) dark=prior==='dark'}catch{}
function paint(){root.dataset.theme=dark?'dark':'light'}
paint()
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('#theme')
 function label(){
  toggle.querySelector('b').textContent=dark?'Light':'Dark'
  toggle.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme')
 }
 label()
 toggle.onclick=()=>{
  dark=!dark;paint();label()
  try{localStorage.setItem('marketplace-theme',root.dataset.theme)}catch{}
 }
 const frames=document.querySelectorAll('figure')
 let i=0
 document.querySelectorAll('.controls button').forEach((b,k)=>b.onclick=()=>{
  frames[i].hidden=true
  i=(i+(k?1:-1)+frames.length)%frames.length
  frames[i].hidden=false
 })
})
