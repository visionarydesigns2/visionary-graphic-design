// ==========================================
// Visionary Designs - JavaScript
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // Smooth Scrolling
    // ===============================
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // ===============================
    // Sticky Header
    // ===============================
    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.position = "fixed";
            header.style.top = "0";
            header.style.left = "0";
            header.style.width = "100%";
            header.style.background = "#ffffff";
            header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
            header.style.zIndex = "1000";
            header.style.padding = "15px";

        } else {

            header.style.position = "relative";
            header.style.boxShadow = "none";

        }

    });

    // ===============================
    // Typing Effect
    // ===============================
    const heroTitle = document.querySelector("#home h2");

    if(heroTitle){

        const text = heroTitle.textContent;

        heroTitle.textContent = "";

        let index = 0;

        function typing(){

            if(index < text.length){

                heroTitle.textContent += text.charAt(index);

                index++;

                setTimeout(typing,60);

            }

        }

        typing();

    }

    // ===============================
    // Fade In Animation
    // ===============================

    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";
                entry.target.style.transform="translateY(0)";

            }

        });

    },{threshold:0.2});

    sections.forEach(section=>{

        section.style.opacity="0";
        section.style.transform="translateY(40px)";
        section.style.transition="all 0.8s ease";

        observer.observe(section);

    });

    // ===============================
    // Active Navigation
    // ===============================

    const navLinks=document.querySelectorAll("nav a");

    window.addEventListener("scroll",()=>{

        let current="";

        sections.forEach(section=>{

            const sectionTop=section.offsetTop-150;

            if(pageYOffset>=sectionTop){

                current=section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#"+current){

                link.classList.add("active");

            }

        });

    });

});

// ==========================================
// Back To Top Button
// ==========================================

const topButton=document.createElement("button");

topButton.innerHTML="↑";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.bottom="30px";
topButton.style.right="30px";
topButton.style.width="55px";
topButton.style.height="55px";
topButton.style.borderRadius="50%";
topButton.style.border="none";
topButton.style.background="#0d6efd";
topButton.style.color="#fff";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.boxShadow="0 10px 20px rgba(0,0,0,.2)";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// ==========================================
// Welcome Message
// ==========================================

setTimeout(()=>{

    console.log("Welcome to Visionary Designs!");

},1000);