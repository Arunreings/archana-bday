/* LETTER: envelope, typing effect, text download */
(() => {
  $("envelope").onclick = () => {
    $("envelope").hidden = true; $("paper").hidden = $("dl").hidden = false;
    let i = 0;
    const t = setInterval(() => {
      $("paper").textContent = CONTENT.letter.slice(0, ++i);
      if (i >= CONTENT.letter.length) clearInterval(t);
    }, 40);
  };
  $("dl").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([CONTENT.letter], { type: "text/plain;charset=utf-8" }));
    a.download = "birthday-letter.txt"; a.click();
  };
})();
