function backinRight(element){
    element.classList.remove('animate__fadeOutRight');
    element.classList.remove('animate__fadeInRight');
    element.classList.add('animate__fadeInRight');
}
function backinLeft(element){
    element.classList.remove('animate__fadeOutLeft');
    element.classList.remove('animate__fadeInLeft');
    element.classList.add('animate__fadeInLeft');

}
function backoutRight(element){
    element.classList.remove('animate__fadeInRight');
    element.classList.remove('animate__fadeOutRight');
    element.classList.add('animate__fadeOutRight');
}  
function backoutLeft(element){
    element.classList.remove('animate__fadeInLeft');
    element.classList.remove('animate__fadeOutLeft');
    element.classList.add('animate__fadeOutLeft');
}

function main(){
window.addEventListener('scroll',()=>{
const navi = document.querySelector('.navigation');
const background = document.getElementById("spaceBackground");

if (window.scrollY >0.8*window.innerHeight){

    navi.classList.add('scrolled');
    background.setAttribute('hidden','true');
    }
else{
    navi.classList.remove('scrolled');
    background.removeAttribute('hidden');
   }
});
    let previous=0; 
    const anchors = document.querySelectorAll(".observer-anchor");

    const observerOptions = {
        root: null,
        threshold: 0.2, // Subimos un poco para evitar disparos accidentales
        rootMargin: "0px 0px -20px 0px" // Margen de seguridad
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // El objetivo de la animación es el hijo (el div con ID)
            const target = entry.target.firstElementChild; 
            let side= "";
            if (!target) return;
            if (previous ==1){
                side = "Left";
                previous=0;
            }
            else{
                side = "Right";
                previous=1;
            }   
            
            
            if (entry.isIntersecting) {
                target.classList.remove(`animate__fadeInLeft`);
                target.classList.remove(`animate__fadeInRight`);
                target.classList.remove('animate__fadeOutLeft');
                target.classList.remove(`animate__fadeOutRight`);
                target.classList.add(`animate__fadeIn${side}`);
                target.style.visibility = "visible";
            
            }else{
                target.classList.remove(`animate__fadeInRight`);
                target.classList.remove('animate__fadeInLeft')
                target.classList.add(`animate_fadeOut${side}`);
                target.style.visibility='hidden';
            }
        });
    }, observerOptions);

    anchors.forEach(anchor => observer.observe(anchor));




}

document.addEventListener('DOMContentLoaded',main);