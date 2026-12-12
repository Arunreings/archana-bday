/* FINALE: balloons, confetti and firework bursts */
(() => {
  $("finalTitle").textContent = `Happy birthday, ${CONTENT.name}`;
  $("finalMsg").textContent = CONTENT.finale;
  function burst() {
    const x = 20+Math.random()*60, y = 20+Math.random()*40;
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("i"), a = i/24*Math.PI*2;
      p.style.cssText = `position:fixed;left:${x}%;top:${y}%;width:7px;height:7px;border-radius:50%;background:${i%2?"#00bde0":"#ffc94d"};pointer-events:none;z-index:15`;
      document.body.append(p);
      p.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a)*110}px,${Math.sin(a)*110}px)`, opacity: 0 }], 1200).onfinish = () => p.remove();
    }
  }
  function party() {
    confetti(100);
    for (let i = 0; i < 10; i++) {
      const b = document.createElement("i");
      b.className = "balloon";
      b.style.cssText = `left:${Math.random()*90}%;--c:${["#ff4d6d","#00bde0","#ffb703","#8b5cf6","#22c55e","#ff7ac6"][i%6]};animation-delay:${Math.random()*2}s`;
      b.onanimationend = () => b.remove();
      document.body.append(b);
    }
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) [0,500,1000,1600].forEach(t => setTimeout(burst, t));
  }
  $("replay").onclick = party;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { party(); o.disconnect(); } }, { threshold: .5 }).observe($("finale"));
})();
