/* FORTUNE COOKIE: random message, never the same twice in a row */
(() => {
  const list = CONTENT.fortunes;
  let last = -1;
  $("cookie").onclick = () => {
    let i;
    do i = Math.floor(Math.random()*list.length); while (i === last && list.length > 1);
    last = i;
    $("wish").textContent = list[i] + " Tap again for another.";
    const c = $("cookie"); c.classList.remove("open"); void c.offsetWidth; c.classList.add("open");
  };
})();
