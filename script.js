function copyPhoneNumber(event) {
  event.preventDefault(); // Prevent default link behavior
  const phoneNumber = "+1 (912) 272-2019";
  navigator.clipboard.writeText(phoneNumber).then(() => {
    alert("Phone number copied to clipboard!");
  }).catch(err => {
    console.error("Failed to copy!", err);
  });
}

// ===== Form 1 =====
const scriptURL1 = 'https://script.google.com/macros/s/AKfycbzlOPp4TP8VyNhG8JOegsMgSXaFH0Mbe_TXaaCHSgoMSofsENKjXIYBv5tMA-c_7r1R/exec';
const form1 = document.getElementById('contact-form');

if (form1) {
  form1.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL1, { method: 'POST', body: new FormData(form1) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form1.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}

// ===== Form 2 =====
const scriptURL2 = 'https://script.google.com/macros/s/AKfycbwuqYpqd0arHNhoGyGINaxnuB90-3-8krHT-W_DBVzN48E1VAAGh_oW3KTm-TbrPjAM/exec';
const form2 = document.getElementById('marble-temple-feedback');

if (form2) {
  form2.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL2, { method: 'POST', body: new FormData(form2) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form2.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}

// ===== Form 3 =====
const scriptURL3 = 'https://script.google.com/macros/s/AKfycbzFE4jelWqBhYqImmqHT2v27BlyfWNhHgrm1ys9cVezGdbzfU43vCsFlSn-UfD50QR_/exec';
const form3 = document.getElementById('chocolate-shop-feedback');

if (form3) {
  form3.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL3, { method: 'POST', body: new FormData(form3) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form3.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}

// ===== Form 4 =====
const scriptURL4 = 'https://script.google.com/macros/s/AKfycbziPNhc3-wzhXe4yHNvI1Y6taJ9gj5d82jgzv9JAq-ncpRVEGB530MYSgkqPRTWRkXF/exec';
const form4 = document.getElementById('waterdrop-feedback');

if (form4) {
  form4.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL4, { method: 'POST', body: new FormData(form4) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form4.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}

// ===== Form 5 =====
const scriptURL5 = 'https://script.google.com/macros/s/AKfycbwYqzYW1kQO446zkDSiOp9Um3Yx9ikLPx_Sx98ZUyKwBSyVsJkjA5938h1KBrsKSMr-KQ/exec';
const form5 = document.getElementById('silent-helper-feedback');

if (form5) {
  form5.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL5, { method: 'POST', body: new FormData(form5) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form5.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}

// ===== Form 6 =====
const scriptURL6 = 'https://script.google.com/macros/s/AKfycbx7iBSu20Bwhh__VCvT78MkzK_sU3QZlqkK9-CKIrZnfrJ34Bk4yS3mb7FOp_4iT0eu/exec';
const form6 = document.getElementById('woodland-grave-feedback');

if (form6) {
  form6.addEventListener('submit', e => {
    e.preventDefault();

    fetch(scriptURL6, { method: 'POST', body: new FormData(form6) })
      .then(response => {
        alert("Message sent successfully, thank you!");
        form6.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Failed to send message.");
      });
  });
}


// --------------------- SIDE MENU ---------------------

var sidemenu = document.getElementById("nav-bar");

function openmenu(){
  sidemenu.style.right = "0";
}
function closemenu(){
  sidemenu.style.right = "-400px";
}

// --------------------- Poster Hovering Mode ---------------------

function openPosterLightbox() {
    document.getElementById('poster-lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePosterLightbox() {
    document.getElementById('poster-lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closePosterLightbox();
});

// --------------------- Home Portfolio Filter ---------------------

document.addEventListener('DOMContentLoaded', function () {
  const section = document.getElementById('portfolio');
  if (!section) return;

  const buttons = section.querySelectorAll('.portfolio-filter-btn');
  const cards = section.querySelectorAll('.home-portfolios-container > a');
  if (!buttons.length || !cards.length) return;

  function applyFilter(filter) {
    cards.forEach(card => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('is-filtered-out', !show);

      // Pause hidden videos so they don't keep decoding in the background
      const video = card.querySelector('video');
      if (video) {
        if (show) video.play().catch(() => {});
        else video.pause();
      }
    });

    buttons.forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active);
    });
  }

  buttons.forEach(btn =>
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter))
  );
});

/* =========================================================
   Hero carousel — paste at the END of script.js
   Runs only on pages that have a .hero-carousel, so other pages are unaffected.
   ========================================================= */
document.querySelectorAll('.hero-carousel').forEach((carousel) => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const interval = parseInt(carousel.dataset.interval, 10) || 4000; // ms between slides
    let current = 0;
    let timer = null;

    // Build one dot per slide
    const dots = Array.from(slides, (_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Go to image ${i + 1}`);
        dot.addEventListener('click', () => { goTo(i); start(); });
        dotsWrap.appendChild(dot);
        return dot;
    });

    function goTo(index) {
        slides[current].classList.remove('is-active');
        dots[current].classList.remove('is-active');
        current = (index + slides.length) % slides.length; // wraps 6 -> 1 and 1 -> 6
        slides[current].classList.add('is-active');
        dots[current].classList.add('is-active');
    }

    function stop() { clearInterval(timer); }
    function start() {           // (re)starts the auto timer, so a manual click gets a full interval
        stop();
        timer = setInterval(() => goTo(current + 1), interval);
    }

    // Arrows
    carousel.querySelector('.carousel-prev').addEventListener('click', () => { goTo(current - 1); start(); });
    carousel.querySelector('.carousel-next').addEventListener('click', () => { goTo(current + 1); start(); });

    // Pause while the mouse is over the image
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    // Swipe on phones/tablets
    let touchX = 0;
    carousel.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; stop(); }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
        start();
    });

    // Don't keep cycling in a background tab
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    // Fullscreen button
    const fsBtn = carousel.querySelector('.carousel-fullscreen');
    if (fsBtn) {
        const nativeFull = () =>
            document.fullscreenElement === carousel || document.webkitFullscreenElement === carousel;
        const isFull = () => nativeFull() || carousel.classList.contains('is-fallback-full');

        function updateState() {
            const full = isFull();
            carousel.classList.toggle('is-full', full);
            fsBtn.setAttribute('aria-label', full ? 'Exit fullscreen' : 'View fullscreen');
        }

        function enterFull() {
            if (carousel.requestFullscreen) carousel.requestFullscreen();
            else if (carousel.webkitRequestFullscreen) carousel.webkitRequestFullscreen();
            else { // iPhone Safari: fake it with a fixed overlay
                carousel.classList.add('is-fallback-full');
                document.documentElement.classList.add('carousel-lock');
                updateState();
            }
        }

        function exitFull() {
            if (document.fullscreenElement) document.exitFullscreen();
            else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
            else {
                carousel.classList.remove('is-fallback-full');
                document.documentElement.classList.remove('carousel-lock');
                updateState();
            }
        }

        fsBtn.addEventListener('click', () => (isFull() ? exitFull() : enterFull()));
        document.addEventListener('fullscreenchange', updateState);
        document.addEventListener('webkitfullscreenchange', updateState);

        // Keyboard while fullscreen: arrows change image, Esc exits (browser handles Esc for native)
        document.addEventListener('keydown', (e) => {
            if (!isFull()) return;
            if (e.key === 'ArrowLeft') { goTo(current - 1); start(); }
            if (e.key === 'ArrowRight') { goTo(current + 1); start(); }
            if (e.key === 'Escape' && !nativeFull()) exitFull();
        });
    }

    goTo(0);
    start();
});

/* ===== Lightbox for any image inside .zoomable ===== */
const imageLightbox = document.getElementById('image-lightbox');
if (imageLightbox) {
    const lbImg = imageLightbox.querySelector('img');
    document.querySelectorAll('.zoomable img').forEach((img) => {
        img.addEventListener('click', () => {
            lbImg.src = img.src;
            lbImg.alt = img.alt;
            imageLightbox.classList.add('active');
        });
    });
    imageLightbox.addEventListener('click', () => imageLightbox.classList.remove('active'));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') imageLightbox.classList.remove('active');
    });
}




