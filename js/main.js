onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U NAZIVA').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300);
      }
    }

    appendTitle();

    // ===== AUTO MUSIC =====
    if (sessionStorage.getItem("playMusic") === "yes") {
      const music = document.getElementById("bgMusic");
      if (music) {
        music.volume = 0;
        music.play().catch(() => {});

        let vol = 0;
        const fade = setInterval(() => {
          if (vol < 0.6) {
            vol += 0.02;
            music.volume = vol;
          } else {
            clearInterval(fade);
          }
        }, 200);
      }
    }

    clearTimeout(c);
  }, 1000);
};
