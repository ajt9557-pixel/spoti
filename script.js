const audio = new Audio();
const playBtn = document.querySelector(".btn-play-pause");

function playTrack(title, artist, icon, src) {
  document.querySelector(".trackname").textContent   = title;
  document.querySelector(".trackartist").textContent = artist;
  document.querySelector(".trackart").textContent    = icon;
  playBtn.textContent = "⏸️";
  audio.src = src;
  audio.play();
}

function libu() {
  const src = document.querySelector('[onclick="libu()"]').dataset.src;
  playTrack("libu-libong buwan", "Kyle", "🎵", src);
}

function manchild() {
  const src = document.querySelector('[onclick="manchild()"]').dataset.src;
  playTrack("Manchild", "Sabrina", "🎵", src);
}

playBtn.addEventListener("click", function () {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸️";
  } else {
    audio.pause();
    playBtn.textContent = "▶️";
  }
});

document.querySelectorAll(".fav").forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (this.textContent === "♡") {
      this.textContent = "♥";
      this.style.color = "#1db954";
      console.log(this);
    } else {
      this.textContent = "♡";
      this.style.color = "";
    }
  });
});

function setActiveNav(id) {
  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

function home()    { setActiveNav("home"); }
function search()  { setActiveNav("search"); document.getElementById("search-input").focus(); }
function library() { setActiveNav("library"); }

function likedsongs()   {}
function chillvibes()   {}
function partyvibes()   {}
function sleepvibes()   {}
function workoutvibes() {}
function topvibes()     {}
function rockvibes()    {}
function workoutmix()   {}