import './style.css'
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import Typed from 'typed.js';

/* Particle load */

async function initParticles() {
  await loadSlim(tsParticles);

  await tsParticles.load({
    id: "tsparticles",
    options: {
        fullScreen: { 
            enable: false // OVO ZAKLJUČAVA PARTICLES UNUTAR TRENUTNOG DIV-A
          },
      fpsLimit: 120,
      background: {
        color: "#0a0d14",
      },
      particles: {
        links: {
          enable: true,
          distance: 300, // Povećano sa 150 na 200 — linije ostaju stalno spojene čak i kad se tačke udalje
          color: "#38bdf8", // Moja cijan boja
          opacity: 0.4,
          width: 1,
          triangles: {
            enable: false // POTPUNO ISKLJUČENI TROUGLOVI
          }
        },
        number: {
          density: {
            enable: true,
            area: 700, // Smanjen area — veća gustina tačaka na ekranu
          },
          value: 80, // Dovoljno tačaka da mreža nikad ne puca
        },
        color: {
          value: ["#38bdf8", "#8b5cf6"],
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: { min: 0.2, max: 0.6 },
        },
        size: {
          value: { min: 1, max: 3 },
        },
        move: {
          enable: true,
          speed: 1, // Malo sporije kretanje osigurava stabilniju i elegantniju mrežu
          direction: "none",
          random: false,
          straight: false,
          outModes: {
            default: "out",
          },
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
        },
        modes: {
          grab: {
            distance: 180,
            links: {
              opacity: 0.7,
            },
          },
        },
      },
      detectRetina: true,
    },
  });
}

initParticles();

const typed = new Typed('#typed-element', {
  strings: ['WordPress', 'Front-End'],
  typeSpeed: 70,       // Brzina kucanja (u ms)
  backSpeed: 70,       // Brzina brisanja
  backDelay: 2000,     // Pauza od 2 sekunde dok je reč kompletno ispisana
  startDelay: 300,     // Blaga pauza pre početka kucanja
  loop: true,          // Ponavlja se beskonačno
  showCursor: true,    // Prikazuje kursor
  cursorChar: '|',     // Karakter za kursor
});

/* Logika za učitavanje datuma */

document.addEventListener('DOMContentLoaded', ()=> {
  const date = document.querySelector('.date');
  const d = new Date();
  date.textContent = d.getFullYear();
})

/* Observer logika*/

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-8');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.20, 
  }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* Hamburger meni */

const hamburgerIcon = document.querySelector('.hamburger-icon');
const hamburgerMenu = document.querySelector('.hamburger-menu');
let isOpen = false;


//!hamburgerMenu.contains(e.target)

document.addEventListener('click', e=> {
  const bigTablet = window.matchMedia('(max-width: 1024px)');
  const smallTablet = window.matchMedia('(max-width: 768px)');
  const bigPhone = window.matchMedia('(max-width: 425px)');
  const mediumPhone = window.matchMedia('(max-width: 375px)');
  const smallPhone = window.matchMedia('(max-width: 320px)');



  if ((e.target === hamburgerIcon) && (!isOpen)) {
      hamburgerMenu.classList.remove('lg:hidden');
      hamburgerMenu.classList.remove('md:hidden');
      hamburgerMenu.classList.remove('max-[426px]:hidden');
    
     
   
    isOpen = true;
    
    
  }  else if (e.target !== hamburgerIcon || ((e.target === hamburgerIcon) && (isOpen))) {
   
      hamburgerMenu.classList.add('lg:hidden');
      hamburgerMenu.classList.add('md:hidden');
      hamburgerMenu.classList.add('max-[426px]:hidden');
    
      
    
      isOpen = false;
    
  

  }
})


document.getElementById("resume-button").addEventListener("click", ()=> {
  window.open("/resume/CV.pdf", "_blank", "noopener,noreferrer");
});
