/* GARDEN: flowers are saved in this browser with localStorage */
(() => {
  const bed = $("bed"), KEY = "birthdayGarden";
  let flowers = [];
  try { flowers = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(flowers)); } catch {} };
  function draw(f, i) {
    const b = document.createElement("button");
    b.className = "flower";
    b.textContent = "✿❀✽❁"[i%4];
    b.style.cssText = `left:${f.x}%;top:${f.y}%;color:${["#00bde0","#d77fa8","#8a7fd7","#e0a526"][i%4]}`;
    b.setAttribute("aria-label", "Read wish");
    b.onclick = e => { e.stopPropagation(); $("flowerWish").textContent = CONTENT.wishes[i % CONTENT.wishes.length]; };
    bed.append(b);
  }
  function plant(x, y) { flowers.push({ x, y }); draw(flowers.at(-1), flowers.length-1); save(); }
  bed.onclick = e => { const r = bed.getBoundingClientRect(); plant((e.clientX-r.left)/r.width*100, (e.clientY-r.top)/r.height*100); };
  bed.onkeydown = e => { if (e.target === bed && e.key === "Enter") plant(10+Math.random()*80, 50+Math.random()*40); };
  $("clear").onclick = () => { flowers = []; bed.innerHTML = ""; save(); };
  flowers.forEach(draw);
})();
