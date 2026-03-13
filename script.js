document.addEventListener('DOMContentLoaded', () => {
    const heartsContainer = document.getElementById('hearts-container');
    const heartSymbols = ['❤️', '💖', '💕', '💗', '💓'];

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 10 + 's'; // 10-15s
        heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
        heartsContainer.appendChild(heart);
            setTimeout(() => {
            heart.remove();
        }, 15000);
    }
        setInterval(createFloatingHeart, 800);
    for(let i=0; i<15; i++) {
        setTimeout(createFloatingHeart, i * 200);
    }
    const clickHeartsContainer = document.getElementById('click-hearts');
    
    document.body.addEventListener('click', (e) => {
        if(e.target.closest('button') || e.target.closest('.lightbox')) return;
        const heart = document.createElement('div');
        heart.classList.add('click-heart');
        heart.innerText = '✨❤️✨';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        clickHeartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    });
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    const observer = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => observer.observe(el));
    const babyParticlesContainer = document.getElementById('baby-particles');
    const babySymbols = ['✨', '⭐', '👶', '❤️'];
    function createBabyParticle() {
        if(!babyParticlesContainer) return;
        const particle = document.createElement('div');
        particle.classList.add('floating-heart');
        particle.innerText = babySymbols[Math.floor(Math.random() * babySymbols.length)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = Math.random() * 3 + 5 + 's';
        
        babyParticlesContainer.appendChild(particle);
        setTimeout(() => particle.remove(), 8000);
    }
    
    setInterval(createBabyParticle, 1000);
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.innerHTML = '<i class="fas fa-play"></i>';
            musicBtn.classList.remove('playing');
        } else {
            // Some browsers require user interaction to play audio, which this button provides
            audio.play().then(() => {
                musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                musicBtn.classList.add('playing');
            }).catch(e => {
                console.log("Audio play failed:", e);
                alert("Audio playback failed. Your browser might be blocking it.");
            });
        }
        isPlaying = !isPlaying;
    });

    // ----------------------------------------------------
    // LIGHTBOX FOR GALLERY
    // ----------------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const closeBtn = document.querySelector('.close-btn');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img').src;
            lightboxImg.src = img;
            lightbox.style.display = 'block';
        });
    });
    
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = 'none';
        }
    });
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.remove('hidden');
        } else {
            scrollTopBtn.classList.add('hidden');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
