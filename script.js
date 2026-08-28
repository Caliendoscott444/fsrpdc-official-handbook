
const input=document.querySelector('.search input');
const links=[...document.querySelectorAll('.nav-link')];
if(input){
 input.addEventListener('input',()=>{
   const q=input.value.toLowerCase().trim();
   links.forEach(a=>a.style.display=(!q||a.textContent.toLowerCase().includes(q))?'block':'none');
 });
}
