window.addEventListener('scroll',()=>{
const navi = document.querySelector('.navigation');
if (window.scrollY > window.innerHeight){
    navi.classList.add('scrolled');

}
else{
    navi.classList.remove('scrolled');
}
});