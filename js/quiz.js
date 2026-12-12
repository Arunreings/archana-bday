/* QUIZ: questions live in content.js (answer = option index, starting at 0) */
(() => {
  const box = $("quizBox"), Q = CONTENT.quiz;
  let n = 0, score = 0;
  function draw() {
    if (n === Q.length) {
      const verdict = score === n ? "You remember everything!" : score > n/2 ? "Very good memory." : "We need to make more memories.";
      box.innerHTML = `<h3>${score} / ${n}</h3><p>${verdict}</p><button>Play again</button>`;
      box.querySelector("button").onclick = () => { n = score = 0; draw(); };
      return confetti(40);
    }
    box.innerHTML = `<progress value="${n}" max="${Q.length}"></progress><p>${Q[n].q}</p>` + Q[n].options.map(o => `<button>${o}</button>`).join("");
    box.querySelectorAll("button").forEach((b, i) => b.onclick = () => { if (i === Q[n].answer) score++; n++; draw(); });
  }
  draw();
})();
