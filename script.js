// Hero Animation
window.addEventListener("load", () => {
    const hero = document.querySelector(".hero");

    hero.style.opacity = "1";
    hero.style.transform = "translateY(0)";
});

// Active Navbar
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// Scroll Reveal
const cards = document.querySelectorAll(
".skill-card, .project-card, .about p"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition=".8s";

    observer.observe(card);

});
// Typing Effect

const text = "Future Computer Science Student";

let i = 0;

function typing(){

    if(i < text.length){

        document.getElementById("typing").textContent += text.charAt(i);

        i++;

        setTimeout(typing,70);

    }

}

window.addEventListener("load",typing);
// Back To Top

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// Navbar Shrink

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        nav.style.padding = "15px 80px";

    }else{

        nav.style.padding = "25px 80px";

    }

});
// Floating Profile Image

const profile = document.querySelector(".profile-img");

let up = true;

setInterval(() => {

    if(up){
        profile.style.transform = "translateY(-10px)";
    }else{
        profile.style.transform = "translateY(0)";
    }

    up = !up;

},1000);
// Mouse Glow Effect

document.addEventListener("mousemove", (e) => {

    document.documentElement.style.setProperty(
        "--mouse-x",
        e.clientX + "px"
    );

    document.documentElement.style.setProperty(
        "--mouse-y",
        e.clientY + "px"
    );

});
// Scroll Progress

window.addEventListener("scroll",()=>{

    const scroll =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const percent =
    (scroll/height)*100;

    document.getElementById("progressBar").style.width =
    percent+"%";

});