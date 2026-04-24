// para la adaptacion de los celulares 
// dar click
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};
// quitar x
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');


//  Del navegador al mover el mouse
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");
        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add("active");
            });
        };
    });

    // el navegador
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
};
//  mouse diseño
ScrollReveal({
     reset: true ,
     distance:"80px",
     duration:2000,
     delay:200
    });
    ScrollReveal().reveal('.home-content, .heading', { original: "top" });
    ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form ', { original: "bottom" });
    ScrollReveal().reveal('.home-content h1, .about-img ', { original: "left" });
    ScrollReveal().reveal('.home-content p, .about-content ', { original: "right" });


    //estilo que se elimina y se reescribe
const typed=new Typed(".multiple-text",{
    strings:["frontend","backend","full stack","desarrollador web"],
    typeSpeed:100,
    backSpeed:100,
    backDeley:100,
    loop:true
});