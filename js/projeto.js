// Liga a animação de cada símbolo quando ele aparece na tela (uma vez só)
const blocos = document.querySelectorAll("[data-anima]");
if ("IntersectionObserver" in window) {
  const olho = new IntersectionObserver(vistos => vistos.forEach(v => {
    if (v.isIntersecting) { v.target.classList.add("visto"); olho.unobserve(v.target); }
  }), { threshold: .3 });
  blocos.forEach(b => olho.observe(b));
} else blocos.forEach(b => b.classList.add("visto"));
