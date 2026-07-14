// ================================
// Portfolio Obed
// Part 1
// ================================

// MENU MOBILE

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click",()=>{

navMenu.classList.toggle("active");

});

// ================================
// TYPING EFFECT
// ================================

const words=[

"Future Software Engineer",

"Game Master",

"AI Assisted Developer",

"Informatics Student"

];

let wordIndex=0;

let charIndex=0;

let isDeleting=false;

const typing=document.getElementById("typing");

function typeEffect(){

const currentWord=words[wordIndex];

if(isDeleting){

typing.textContent=currentWord.substring(0,charIndex--);

}else{

typing.textContent=currentWord.substring(0,charIndex++);

}

let speed=120;

if(!isDeleting && charIndex===currentWord.length+1){

speed=1700;

isDeleting=true;

}

if(isDeleting && charIndex===0){

isDeleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

setTimeout(typeEffect,speed);

}

typeEffect();
// ======================================
// NAVBAR EFFECT
// ======================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(8,8,8,.95)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(0,0,0,.45)";
        navbar.style.boxShadow = "none";

    }

});

// ======================================
// BACK TO TOP BUTTON
// ======================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about, .stats, .education, .experience, .workshop, .skills, .hobby, .projects, .contact"
).forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ======================================
// PROGRESS BAR ANIMATION
// ======================================

const bars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const bar = entry.target;

            const width = bar.style.width || window.getComputedStyle(bar).width;

            const target = bar.classList.contains("html") ? "75%" :
                           bar.classList.contains("css") ? "65%" :
                           bar.classList.contains("js") ? "45%" :
                           bar.classList.contains("ai") ? "90%" :
                           bar.classList.contains("ps") ? "80%" : "0%";

            bar.style.width = "0";

            setTimeout(() => {
                bar.style.transition = "width 1.2s ease";
                bar.style.width = target;
            }, 200);

        }

    });

}, {
    threshold: 0.5
});

bars.forEach((bar) => {

    skillObserver.observe(bar);

});

// ======================================
// COPYRIGHT YEAR OTOMATIS
// ======================================

const copyright = document.querySelector(".copyright");

if (copyright) {

    const year = new Date().getFullYear();

    copyright.innerHTML =
        `© ${year} Obed Edom Mangasi Purba. All Rights Reserved.`;

}

console.log("Portfolio Obed berhasil dimuat 🚀");