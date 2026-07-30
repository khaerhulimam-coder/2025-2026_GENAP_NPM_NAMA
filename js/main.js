// ======================================
// Mobile Menu
// ======================================

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if(menuToggle && menu){

    menuToggle.addEventListener("click", function(){

        menu.classList.toggle("show");

    });

}

// ======================================
// Active Menu
// ======================================

const navLinks = document.querySelectorAll(".menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if(window.innerWidth <= 768){

            menu.classList.remove("show");

        }

    });

});

// ======================================
// NAVBAR SCROLL
// ======================================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// ======================================
// PRELOADER
// ======================================

window.addEventListener("load",function(){

    const loader=document.getElementById("preloader");

    if(loader){

        loader.style.display="none";

    }

});


// ======================================
// BACK TO TOP
// ======================================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(topBtn){

        if(window.scrollY>400){

            topBtn.style.display="block";

        }else{

            topBtn.style.display="none";

        }

    }

});

if(topBtn){

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

// ======================================
// SCROLL PROGRESS
// ======================================

window.addEventListener("scroll",()=>{

    const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

    const progress=(window.pageYOffset/totalHeight)*100;

    const bar=document.getElementById("progress-bar");

    if(bar){

        bar.style.width=progress+"%";

    }

});

// ======================================
// GALLERY LIGHTBOX
// ======================================

const galleryItems=document.querySelectorAll(".gallery-item img");

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.getElementById("lightbox-image");

const close=document.getElementById("close-lightbox");

galleryItems.forEach(img=>{

    img.addEventListener("click",()=>{

        if(lightbox && lightboxImage){

            lightbox.style.display="flex";

            lightboxImage.src=img.src;

        }

    });

});

if(close){

    close.addEventListener("click",()=>{

        lightbox.style.display="none";

    });

}

if(lightbox){

    lightbox.addEventListener("click",(e)=>{

        if(e.target===lightbox){

            lightbox.style.display="none";

        }

    });

}


/* ==========================================
ANIMATED COUNTER
========================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const increment = target / 120;

            const updateCounter = ()=>{

                current += increment;

                if(current < target){

                    counter.innerText = Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target.toLocaleString() + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/* ==========================================
SCROLL REVEAL
========================================== */

const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = ()=>{

    const windowHeight = window.innerHeight;

    reveals.forEach(reveal=>{

        const top = reveal.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            reveal.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

