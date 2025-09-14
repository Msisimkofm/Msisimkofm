document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach(card => {
    const playBtn = card.querySelector(".play-episode");
    const thumbnail = card.querySelector(".thumbnail");
    const video = card.querySelector("video");
    const youtube = card.querySelector(".youtube-embed iframe");

    if (playBtn) {
      playBtn.addEventListener("click", e => {
        e.preventDefault();

        // Ficha thumbnail
        if (thumbnail) thumbnail.style.display = "none";

        // 1️⃣ Ikiwa video ya ndani ipo
        if (video && video.querySelector("source")?.src) {
          video.style.display = "block";
          video.play();
        }
        // 2️⃣ Ikiwa YouTube link ipo na video ya ndani haipo
        else if (youtube && youtube.src && youtube.src.trim() !== "") {
          window.open(youtube.src, "_blank");
        }
        // 3️⃣ Hakuna video wala YouTube
        else {
          alert("Hakuna video inapatikana kwa podcast hii.");
        }
      });
    }
  });
});
