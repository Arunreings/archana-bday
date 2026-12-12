/* COUNTDOWN: waits for CONTENT.birthday, then 3-2-1 and curtain opening on every visit.
   Add ?preview to the address to skip the waiting screen. */
(() => {
  const target = new Date(CONTENT.birthday).getTime(), box = $("countdown");
  history.scrollRestoration = "manual";

  function intro() {
    const o = document.createElement("div");
    o.id = "intro";
    o.innerHTML = "<b></b>";
    document.body.append(o);
    document.body.classList.add("locked", "opening");
    scrollTo(0, 0);
    let n = 3;
    (function step() {
      if (n) {
        o.innerHTML = `<b>${n--}</b>`; // a new element restarts the animation
        return setTimeout(step, 1000);
      }
      o.innerHTML = "<b>♥</b>";
      o.classList.add("open");
      confetti(180);
      setTimeout(() => { o.remove(); document.body.classList.remove("locked", "opening"); }, 1800);
    })();
  }

  if (location.search.includes("preview") || !(target > Date.now())) return intro();

  box.hidden = false; document.body.classList.add("locked");
  ["#ff4d6d","#fff","#ffb703","#8b5cf6","#22c55e","#ff7ac6","#00bde0","#ff4d6d"].forEach((color, i) => {
    const b = document.createElement("i");
    b.className = "balloon float";
    b.style.cssText = `--c:${color};left:${i*13 + 2}%;animation-duration:${9 + i%3*3}s;animation-delay:-${i*2.3}s`;
    box.append(b);
  });
  let timer;
  function tick() {
    const s = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    $("timer").innerHTML = [["Days", s/86400], ["Hours", s/3600%24], ["Minutes", s/60%60], ["Seconds", s%60]]
      .map(([label, v]) => `<div><b>${String(Math.floor(v)).padStart(2,"0")}</b>${label}</div>`).join("");
    if (!s) { clearInterval(timer); box.hidden = true; intro(); }
  }
  timer = setInterval(tick, 1000); tick();
})();
