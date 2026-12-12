/* SHARED HELPERS + WELCOME, ABOUT, TIMELINE */
const $ = id => document.getElementById(id);
function confetti(n = 80) {
  for (let i = 0; i < n; i++) {
    const b = document.createElement("i");
    b.className = "bit";
    b.style.cssText = `left:${Math.random()*100}%;background:${["#00bde0","#00bde0","#b3ebf5","#ffc94d"][i%4]};animation-delay:${Math.random()}s`;
    b.onanimationend = () => b.remove();
    document.body.append(b);
  }
}
(() => {
  // Welcome
  $("greet").textContent = `Happy birthday, ${CONTENT.name}`;
  $("sub").textContent = CONTENT.welcome;
  $("enter").onclick = () => $("about").scrollIntoView();
  // Kite follows scroll
  addEventListener("scroll", () => {
    const p = scrollY / (document.body.scrollHeight - innerHeight);
    $("kite").style.top = 60 + p * (innerHeight - 170) + "px";
  }, { passive: true });
})();

/* CUTE EFFECTS: floating hearts, tap sparkles, scroll reveal */
(() => {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const shapes = ["♥","★","✿","✦"], pick = () => shapes[Math.floor(Math.random()*4)];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("i");
    s.textContent = pick();
    s.style.cssText = `left:${Math.random()*100}%;font-size:${12+Math.random()*18}px;animation-duration:${10+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;
    $("floaties").append(s);
  }
  addEventListener("pointerdown", e => {
    for (let i = 0; i < 5; i++) {
      const s = document.createElement("i");
      s.className = "spark"; s.textContent = pick();
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.random()*90-45}px;--y:${-20-Math.random()*60}px`;
      s.onanimationend = () => s.remove();
      document.body.append(s);
    }
  });
  const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }));
  document.querySelectorAll("section").forEach(s => { s.classList.add("reveal"); io.observe(s); });
})();
