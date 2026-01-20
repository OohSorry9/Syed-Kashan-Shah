window.onload = function(){

const hamburger = document.querySelector('.hamburger')
const overlay = document.getElementById('overlay')


hamburger.addEventListener('click', () => {

    overlay.classList.toggle('FadeIn')
    overlay.classList.toggle('active')
})


const list = Array.from(document.getElementsByClassName('list'))


list.forEach( (e) => {
    e.addEventListener('click', (item) => {
        overlay.classList.remove('active')
        overlay.classList.remove('animation')
    })
})
}

Proj1Button.onclick = function() {
    window.open("https://oohsorry9.github.io/AyahAPI/", "_blank");
}
Proj2Button.onclick = function() {
    window.open("https://2-d-game.vercel.app/", "_blank");
}

Proj3Button.onclick = function() {
    window.open("https://paint-umber.vercel.app/", "_blank");
}


//GSAP
gsap.registerPlugin(ScrollTrigger);


gsap.from(".text-container",{
    scrollTrigger:".text-container",
    duration: 2,
    delay: 0.5,
    x: "100vw",
    ease: "power3.out"
})

gsap.fromTo(".text_anim",
  { opacity: 0 },
  {
    scrollTrigger: ".text_anim",
    opacity: 1,
    delay: 1,
    duration: 1,
    stagger: 0.7,
    ease: "power3.out"
  }
);

gsap.from(".image-container", {
    scrollTrigger:".image-container",
    duration: 2,
    x: "-100vw",
    ease: "power3.out",
})
