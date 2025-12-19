window.addEventListener('scroll',()=>{
const navi = document.querySelector('.navigation');
const background = document.getElementById("spaceBackground");
console.log(window.scrollY/window.innerHeight);
if (window.scrollY >0.8*window.innerHeight){

    navi.classList.add('scrolled');
    background.setAttribute('hidden','true');
    }
else{
    navi.classList.remove('scrolled');
    background.removeAttribute('hidden');
   }
});