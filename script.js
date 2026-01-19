const audio = document.getElementById("audio");

const grids = {
  popular: document.getElementById("popular"),
  sidhu: document.getElementById("sidhu"),
  arijit: document.getElementById("arijit"),
  ap: document.getElementById("ap"),
};

const playerImg = document.getElementById("playerImg");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playBtn = document.getElementById("playBtn");
const seek = document.getElementById("seek");
const cur = document.getElementById("cur");
const dur = document.getElementById("dur");

const expanded = document.getElementById("expanded");
const expImg = document.getElementById("expImg");
const expTitle = document.getElementById("expTitle");
const expArtist = document.getElementById("expArtist");
const expSeek = document.getElementById("expSeek");

function time(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

async function load(query, grid) {
  grid.innerHTML = "";
  const res = await fetch(
    `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=12`
  );
  const data = await res.json();

  data.results.forEach(song => {
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML = `
      <img src="${song.artworkUrl100.replace("100x100","300x300")}">
      <h4>${song.trackName}</h4>
      <p>${song.artistName}</p>
    `;
    c.onclick = () => play(song);
    grid.appendChild(c);
  });
}

function play(song) {
  audio.src = song.previewUrl;
  audio.play();

  playerImg.src = song.artworkUrl100;
  playerTitle.textContent = song.trackName;
  playerArtist.textContent = song.artistName;

  expImg.src = playerImg.src;
  expTitle.textContent = song.trackName;
  expArtist.textContent = song.artistName;
}

playBtn.onclick = () => {
  audio.paused ? audio.play() : audio.pause();
};

audio.ontimeupdate = () => {
  if (!audio.duration) return;
  seek.value = (audio.currentTime / audio.duration) * 100;
  expSeek.value = seek.value;
  cur.textContent = time(audio.currentTime);
  dur.textContent = time(audio.duration);
};

seek.oninput = () => {
  audio.currentTime = (seek.value / 100) * audio.duration;
};
expSeek.oninput = () => {
  audio.currentTime = (expSeek.value / 100) * audio.duration;
};

document.getElementById("miniPlayer").onclick = () => {
  if (audio.src) expanded.classList.add("show");
};
document.getElementById("close").onclick = () => {
  expanded.classList.remove("show");
};

document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") load(e.target.value, grids.popular);
});

document.querySelectorAll(".filters button").forEach(b => {
  b.onclick = () => load(b.dataset.q, grids.popular);
});

/* AUTO LOAD */
load("Indian pop", grids.popular);
load("Sidhu Moose Wala", grids.sidhu);
load("Arijit Singh", grids.arijit);
load("AP Dhillon", grids.ap);
