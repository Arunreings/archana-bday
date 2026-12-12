/* MUSIC PLAYER: add files in assets/music and list them in content.js */
(() => {
  const audio = new Audio(), list = CONTENT.songs;
  let i = 0;
  function load() {
    audio.src = list[i].file;
    $("song").textContent = list[i].title;
    $("cover").hidden = false;
    $("cover").onerror = () => $("cover").hidden = true;
    $("cover").src = list[i].cover;
  }
  const play = () => audio.play().catch(() => $("song").textContent = "Song file not found");
  const skip = d => { i = (i + d + list.length) % list.length; load(); play(); };
  $("play").onclick = () => audio.paused ? play() : audio.pause();
  $("prev").onclick = () => skip(-1);
  $("next").onclick = () => skip(1);
  audio.onended = () => skip(1);
  audio.onplay = () => { $("player").classList.add("playing"); $("play").textContent = "Pause"; };
  audio.onpause = () => { $("player").classList.remove("playing"); $("play").textContent = "Play"; };
  $("enter").addEventListener("click", play); // a tap is required before browsers allow sound
  load();
})();
