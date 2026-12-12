/* PHOTO BOOTH: camera, filters, frames, download. Nothing is uploaded. */
(() => {
  const video = $("video"), out = $("photo"), ctx = out.getContext("2d");
  const raw = document.createElement("canvas"); raw.width = raw.height = 1080;
  let stream, blob;
  const show = taken => { video.hidden = taken; out.hidden = !taken; $("snap").hidden = taken; $("retake").hidden = $("save").hidden = !taken; };
  const stop = () => stream && stream.getTracks().forEach(t => t.stop());

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia) return $("camMsg").textContent = "Camera not supported here. Open this page in Chrome or Safari over HTTPS or localhost.";
    try {
      stop();
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 } }, audio: false });
      video.srcObject = stream;
      $("start").hidden = true; show(false);
      $("camMsg").textContent = "Smile!";
    } catch (e) {
      $("start").hidden = false;
      $("camMsg").textContent = e.name === "NotAllowedError" ? "Camera permission was blocked. Allow it in browser settings, then try again." : "Could not open the camera. Close other apps using it and try again.";
    }
  }
  // Filters are done pixel by pixel so they also work on iPhone
  function applyFilter(type) {
    const img = ctx.getImageData(60, 60, 1080, 1080), d = img.data;
    for (let p = 0; p < d.length; p += 4) {
      const r = d[p], g = d[p+1], b = d[p+2], y = .3*r + .59*g + .11*b;
      if (type === "bw") d[p] = d[p+1] = d[p+2] = y;
      if (type === "vintage") { d[p] = y + 40; d[p+1] = y + 20; d[p+2] = y - 10; }
      if (type === "warm") { d[p] = r + 25; d[p+1] = g + 8; d[p+2] = b - 20; }
    }
    ctx.putImageData(img, 60, 60);
  }
  // FRAMES: name: [label, background, text colour, decorations, decoration colours]
  const FRAMES = {
    polaroid: ["Polaroid", "#fff", "#29465B", "", []],
    sky: ["Sky", "#00bde0", "#fff", "☁", ["#fff"]],
    stars: ["Stars", "#e0f8fc", "#29465B", "★✦", ["#00bde0", "#ffc94d"]],
    hearts: ["Hearts", "#ffe3ec", "#a8325a", "♥", ["#ff5c8a", "#ff9ab8"]],
    flowers: ["Flowers", "#f3fff6", "#29465B", "✿❀", ["#ff8fb1", "#00bde0", "#b08cff"]],
    party: ["Party", "#fff7d6", "#29465B", "●▲■", ["#00bde0", "#ff5c8a", "#ffb000"]],
    music: ["Music", "#efe8ff", "#4b2f86", "♪♫", ["#7a5cd6", "#00bde0"]],
    royal: ["Royal", "#00637a", "#ffe08a", "♛✦", ["#ffe08a"]],
    snow: ["Snow", "#bfefff", "#0f3042", "❄", ["#fff"]],
    film: ["Film strip", "#222", "#fff", "■", ["#fff"]]
  };
  $("frame").innerHTML = Object.entries(FRAMES).map(([key, f]) => `<option value="${key}">${f[0]}</option>`).join("");
  function decorate(icons, colors) {
    if (!icons) return;
    const spots = [];
    for (let x = 40; x <= 1160; x += 140) spots.push([x, 45], [x, 1160]);
    for (let y = 185; y <= 1025; y += 140) spots.push([32, y], [1168, y]);
    spots.push([90, 1280], [1110, 1280], [180, 1350], [1020, 1350]);
    ctx.font = "64px sans-serif"; ctx.textBaseline = "middle";
    spots.forEach(([x, y], i) => { ctx.fillStyle = colors[i % colors.length]; ctx.fillText(icons[i % icons.length], x, y); });
    ctx.textBaseline = "alphabetic";
  }
  function render() {
    const [, bg, ink, icons, colors] = FRAMES[$("frame").value];
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 1400);
    ctx.drawImage(raw, 60, 60);
    applyFilter($("filter").value);
    ctx.textAlign = "center"; ctx.fillStyle = ink;
    ctx.font = "64px Caveat, cursive";
    ctx.fillText(`Happy birthday, ${CONTENT.name}`, 600, 1280);
    decorate(icons, colors);
    blob = null; out.toBlob(b => blob = b, "image/png");
  }
  $("start").onclick = $("retake").onclick = start;
  $("snap").onclick = () => {
    const w = video.videoWidth, h = video.videoHeight, s = Math.min(w, h);
    if (!s) return;
    const r = raw.getContext("2d");
    r.save(); r.translate(1080, 0); r.scale(-1, 1); // mirror, same as preview
    r.drawImage(video, (w-s)/2, (h-s)/2, s, s, 0, 0, 1080, 1080);
    r.restore(); stop(); render(); show(true);
  };
  $("frame").onchange = $("filter").onchange = () => { if (!out.hidden) render(); };
  $("save").onclick = () => {
    if (!blob) return;
    const file = new File([blob], "birthday-selfie.png", { type: "image/png" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file] }).catch(() => {});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
})();
