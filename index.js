// MENU MOBILE
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
toggle.addEventListener("click", () => { navLinks.classList.toggle("active"); });
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => { navLinks.classList.remove("active"); });
});

// FOOTER ANIMADO
const footer = document.querySelector("footer");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ footer.classList.add("show"); }
  });
});
observer.observe(footer);

// PARTICLES
particlesJS("particles-js", {
  particles: {
    number: { value:80, density:{ enable:true, value_area:800 } },
    color:{ value:"#00d4ff" },
    shape:{ type:"circle" },
    opacity:{ value:0.5, random:true },
    size:{ value:3, random:true },
    line_linked:{ enable:true, distance:150, color:"#00d4ff", opacity:0.2, width:1 },
    move:{ enable:true, speed:2, direction:"none", random:false, straight:false, out_mode:"out", bounce:false }
  },
  interactivity:{
    detect_on:"canvas",
    events:{ onhover:{ enable:true, mode:"repulse" }, onclick:{ enable:true, mode:"push" }, resize:true },
    modes:{ repulse:{ distance:100, duration:0.4 }, push:{ particles_nb:4 } }
  },
  retina_detect:true
});
