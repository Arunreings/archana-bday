/* REASONS flip cards + BALLOON POP (text is in content.js) */
(() => {
  CONTENT.reasons.forEach(([front, back]) => {
    const b = document.createElement("button");
    b.className = "flip";
    b.innerHTML = `<span><span>${front} ♥</span><span>${back}</span></span>`;
    b.onclick = () => b.classList.toggle("on");
    $("flips").append(b);
  });
  CONTENT.balloons.forEach((note, i) => {
    const b = document.createElement("button");
    b.className = "pop";
    b.style.setProperty("--c", ["#ff4d6d","#00bde0","#ffb703","#8b5cf6","#22c55e","#ff7ac6"][i%6]);
    b.setAttribute("aria-label", "Pop balloon " + (i+1));
    b.style.animationDelay = -i/2 + "s";
    b.onclick = () => { $("popMsg").textContent = note + "!"; b.textContent = note; b.classList.add("done"); confetti(25); };
    $("balloons").append(b);
  });
})();
