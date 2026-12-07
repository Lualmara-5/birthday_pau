(() => {
  "use strict";
  const content = window.BIRTHDAY_CONTENT || {};
  const slides = [...document.querySelectorAll(".slide")];
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsWrap = document.getElementById("dots");
  const progressBar = document.getElementById("progressBar");
  const slideCount = document.getElementById("slideCount");
  const navLabel = document.getElementById("navLabel");
  const audio = document.getElementById("birthdayAudio");
  const musicToggle = document.getElementById("musicToggle");
  const labels = ["LA PORTADA", "EL DÍA", "UN DETALLE", "RECUERDOS", "UNA CARTA", "DESPEDIDA"];
  let current = 0;
  let musicAttempted = false;

  // Apply editable copy. Text is inserted as text except explicitly authored HTML in finale.title.
  document.querySelectorAll("[data-content]").forEach(el => {
    const path = el.dataset.content.split(".");
    let value = path.reduce((obj, key) => obj && obj[key], content);
    if (value == null) return;
    if (el.dataset.content === "finale.title") el.innerHTML = value;
    else el.textContent = value;
  });
  const recipient = content.name || "Mi chica";
  document.getElementById("coverName").textContent = recipient;
  document.querySelectorAll('[data-content="letter.title"]').forEach(el => {
    if (!content.letter?.title) el.textContent = `${recipient},`;
  });
  document.querySelectorAll('[data-content="signature"]').forEach(el => el.textContent = content.signature || "Con cariño");

  // Calendar: Monday-first, December 2026 begins Tuesday.
  const calendar = document.getElementById("calendarDays");
  for (let i = 0; i < 1; i++) {
    const blank = document.createElement("span");
    blank.className = "empty";
    blank.setAttribute("aria-hidden", "true");
    calendar.appendChild(blank);
  }
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement("span");
    cell.textContent = day;
    if (day === 7) {
      cell.className = "birthday-day";
      cell.setAttribute("aria-label", "7 de diciembre, cumpleaños");
      cell.innerHTML = '<b>7</b><i class="ri-heart-fill"></i>';
    }
    calendar.appendChild(cell);
  }

  // Photo slots gracefully fall back to a designed placeholder.
  document.querySelectorAll("[data-photo]").forEach(slot => {
    const file = slot.dataset.photo;
    const img = slot.querySelector("img");
    const fallback = slot.querySelector(".photo-fallback");
    img.src = `assets/images/${file}`;
    img.addEventListener("load", () => {
      slot.classList.add("has-photo");
      if (fallback) fallback.hidden = true;
    });
    img.addEventListener("error", () => {
      slot.classList.remove("has-photo");
      img.hidden = true;
      if (fallback) fallback.hidden = false;
    });
  });

  // Local GIFs take priority; supplied Tenor GIFs are the fallback.
  document.querySelectorAll(".gif-slot").forEach(img => {
    const local = `assets/gifs/${img.dataset.local}`;
    const external = img.dataset.external;
    img.src = local;
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackTried && external) {
        img.dataset.fallbackTried = "true";
        img.src = external;
      } else {
        img.hidden = true;
      }
    });
  });

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot${i === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Ir a ${labels[i].toLowerCase()}`);
    dot.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(dot);
  });

  function showSlide(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    [...dotsWrap.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "step" : "false");
    });
    slideCount.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    navLabel.textContent = labels[current];
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
    nextBtn.innerHTML = current === slides.length - 1
      ? '<span>Fin</span><i class="ri-sparkling-2-line"></i>'
      : '<span>Next</span><i class="ri-arrow-right-line"></i>';
    if (current === 2) document.querySelector(".gift-slide").classList.add("visited");
  }
  prevBtn.addEventListener("click", () => showSlide(current - 1));
  nextBtn.addEventListener("click", () => showSlide(current + 1));
  document.querySelectorAll("[data-next]").forEach(btn => btn.addEventListener("click", () => showSlide(current + 1)));
  document.getElementById("homeLink").addEventListener("click", e => { e.preventDefault(); showSlide(0); });
  document.getElementById("replayBtn").addEventListener("click", () => showSlide(0));

  // Gift reveal supports mouse, touch, keyboard and assistive technology.
  const giftBox = document.getElementById("giftBox");
  const revealGift = () => {
    if (giftBox.classList.contains("opened")) return;
    giftBox.classList.add("opened");
    document.getElementById("giftMessage").classList.add("revealed");
    document.getElementById("giftHint").textContent = "Un detalle preparado especialmente para ti";
  };
  giftBox.addEventListener("click", revealGift);
  giftBox.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revealGift(); }
  });

  // Music is only attempted after a user gesture. Missing file is harmless.
  function updateMusicUI(playing) {
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
    musicToggle.innerHTML = playing
      ? '<i class="ri-pause-line"></i><span class="music-label">Pausar</span><span class="music-equalizer" aria-hidden="true"><b></b><b></b><b></b></span>'
      : '<i class="ri-music-2-line"></i><span class="music-label">Música</span><span class="music-equalizer" aria-hidden="true"><b></b><b></b><b></b></span>';
  }
  audio.volume = 0.42;
  async function startMusic() {
    musicAttempted = true;
    try {
      await audio.play();
      updateMusicUI(true);
    } catch (_) {
      updateMusicUI(false);
      musicToggle.title = "Agrega birthday-song.mp3 en assets/music/";
    }
  }
  musicToggle.addEventListener("click", async () => {
    if (audio.paused) await startMusic();
    else { audio.pause(); updateMusicUI(false); }
  });
  audio.addEventListener("play", () => updateMusicUI(true));
  audio.addEventListener("pause", () => updateMusicUI(false));
  audio.addEventListener("error", () => {
    updateMusicUI(false);
    musicToggle.title = "Agrega tu archivo en assets/music/birthday-song.mp3";
  });
  // First meaningful interaction may start music if a valid file is present.
  document.addEventListener("pointerdown", () => {
    if (!musicAttempted && audio.readyState > 0) startMusic();
  }, { once: true });

  document.addEventListener("keydown", e => {
    if (["ArrowRight", "PageDown"].includes(e.key)) showSlide(current + 1);
    if (["ArrowLeft", "PageUp"].includes(e.key)) showSlide(current - 1);
    if (e.key === "Home") showSlide(0);
    if (e.key === "End") showSlide(slides.length - 1);
  });

  let touchStartX = 0;
  const deck = document.getElementById("deck");
  deck.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  deck.addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 65) showSlide(current + (delta < 0 ? 1 : -1));
  }, { passive: true });

  showSlide(0);
})();