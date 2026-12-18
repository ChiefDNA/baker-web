const btn=document.querySelector(".hamb"),nav=document.querySelector("nav");if(btn&&nav)btn.addEventListener("click",()=>nav.classList.toggle("open"));document.querySelectorAll("#year").forEach(x=>x.textContent=new Date().getFullYear());const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal,.card,.partner").forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%5)*80+"ms";observer.observe(el)});
// Partners carousel: timed rotation, manual dot navigation and accessible pause on interaction.
(() => {
  const carousel = document.querySelector(".partner-carousel");
  if (!carousel) return;
  const slides = Array.from(carousel.querySelectorAll(".partner"));
  const dots = Array.from(carousel.querySelectorAll(".partner-dot"));
  if (slides.length < 2 || dots.length !== slides.length) return;
  let current = 0;
  let timer = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showSlide(next) {
    const previous = current;
    current = (next + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      slide.classList.remove("active", "leaving");
      slide.setAttribute("aria-hidden", index === current ? "false" : "true");
      if (index === current) slide.classList.add("active");
      else if (index === previous) slide.classList.add("leaving");
    });
    dots.forEach((dot, index) => {
      const selected = index === current;
      dot.classList.toggle("active", selected);
      if (selected) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (!reducedMotion.matches) timer = window.setInterval(() => showSlide(current + 1), 4500);
  }
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    showSlide(index); start();
  }));
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", event => {
    if (!carousel.contains(event.relatedTarget)) start();
  });
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  reducedMotion.addEventListener?.("change", start);
  showSlide(0);
  start();
})();
