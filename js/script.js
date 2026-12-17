// ▼ EDIT THE RECIPIENT'S NAME AND TIMING HERE
const CONFIG = {
  name: "Yumi",
  loadingMs: 3200,
  messages: ["Preparing something special...", "Just a little moment...", "Almost there."]
};

const $ = id => document.getElementById(id);
const video = $("video"), music = $("music"), player = document.querySelector(".player");
document.querySelectorAll(".name").forEach(el => el.textContent = CONFIG.name);

function show(id) {
  document.querySelectorAll(".stage").forEach(s => s.classList.toggle("active", s.id === id));
}

/* 1. Video: the "Click Me" button appears only after playback ends */
$("play").onclick = () => video.play().then(() => $("play").hidden = true).catch(() => {});
video.onclick = () => {                       // tap to pause or resume
  if (video.ended) return;
  video.paused ? video.play() : video.pause();
};
video.onended = () => { $("open").hidden = false; };
// A broken or missing file must not trap the recipient
function videoFailed() {
  $("videoError").hidden = false;
  $("play").hidden = true;
  $("open").hidden = false;
}
video.onerror = videoFailed;
if (video.error) videoFailed();

/* 2. Loading screen. Music starts inside this click so browsers allow it */
$("open").onclick = () => {
  video.pause();
  music.volume = $("volume").value;
  music.muted = true;                         // stays silent until the letter appears
  music.play().catch(updatePlayer);
  show("loading");
  let i = 0;
  const timer = setInterval(() => {
    $("loadText").textContent = CONFIG.messages[++i % CONFIG.messages.length];
  }, CONFIG.loadingMs / CONFIG.messages.length);
  setTimeout(() => {
    clearInterval(timer);
    show("letter");
    music.currentTime = 0;
    music.muted = false;
    go(0);
  }, CONFIG.loadingMs);
};

/* 3. Index is built from the <section> elements in index.html */
const sections = [...document.querySelectorAll(".sheet section")];
const tabs = sections.map((section, i) => {
  const b = document.createElement("button");
  b.innerHTML = `<span aria-hidden="true">${section.dataset.icon}</span>${section.dataset.title}`;
  b.onclick = () => go(i);
  $("index").append(b);
  return b;
});
let current = 0;
function go(i) {
  current = i;
  sections.forEach((s, n) => s.classList.toggle("on", n === i));
  tabs.forEach((t, n) => t.setAttribute("aria-current", n === i));
  $("next").textContent = i === sections.length - 1 ? "Read again" : "Continue reading";
  $("letter").scrollTo({ top: 0, behavior: "smooth" });
}
$("next").onclick = () => go((current + 1) % sections.length);
go(0);

/* Music control: switching sections never touches the audio element */
function updatePlayer() {
  const on = !music.paused;
  player.classList.toggle("playing", on);
  $("toggle").textContent = on ? "Pause music" : "Play music";
  $("toggle").setAttribute("aria-label", $("toggle").textContent);
}
music.onplay = music.onpause = updatePlayer;
$("toggle").onclick = () => music.paused ? music.play().catch(updatePlayer) : music.pause();
$("volume").oninput = e => music.volume = e.target.value;
music.onerror = () => { player.hidden = true; };

/* Missing photos become tidy placeholders */
document.querySelectorAll("figure img").forEach(img => {
  const swap = () => {
    const box = document.createElement("div");
    box.className = "empty";
    box.textContent = "Your photo here";
    img.replaceWith(box);
  };
  img.complete && !img.naturalWidth ? swap() : img.onerror = swap;
});
