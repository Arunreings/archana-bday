/* SCRATCH CARDS: mouse and touch through pointer events */
(() => {
  CONTENT.scratch.forEach(msg => {
    const card = document.createElement("div");
    card.className = "scratch";
    card.innerHTML = `<p>${msg}</p><canvas width="300" height="160" aria-label="Scratch card"></canvas>`;
    $("cards").append(card);
    const cv = card.querySelector("canvas"), x = cv.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#00bde0"; x.fillRect(0, 0, 300, 160);
    x.fillStyle = "#29465B"; x.textAlign = "center"; x.font = "20px sans-serif"; x.fillText("Scratch here", 150, 86);
    x.globalCompositeOperation = "destination-out";
    let down = false;
    const scratch = e => {
      if (!down) return;
      const r = cv.getBoundingClientRect();
      x.beginPath(); x.arc((e.clientX-r.left)*300/r.width, (e.clientY-r.top)*160/r.height, 22, 0, 7); x.fill();
    };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); scratch(e); };
    cv.onpointermove = scratch;
    cv.onpointerup = cv.onpointercancel = () => {
      down = false;
      const d = x.getImageData(0, 0, 300, 160).data;
      let clear = 0;
      for (let p = 3; p < d.length; p += 4) if (!d[p]) clear++;
      if (clear > 300*160*.45) cv.remove();
    };
  });
})();
