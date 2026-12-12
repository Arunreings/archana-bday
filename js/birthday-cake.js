/* CAKE: light candles, then blow them out */
(() => {
  const c = $("candles"), btn = $("cakeBtn");
  c.innerHTML = "<i></i>".repeat(5);
  btn.onclick = () => {
    const lit = c.classList.toggle("lit");
    btn.textContent = lit ? "Blow out the candles" : "Light them again";
    $("cakeMsg").textContent = lit ? "Close your eyes and make a wish." : `Happy birthday, ${CONTENT.name}! May your wish come true.`;
    if (!lit) confetti();
  };
})();
