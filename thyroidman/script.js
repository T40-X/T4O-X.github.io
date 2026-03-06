/* ===================================================
   THYROIDMAN — script.js
   Handles: Navbar scroll, Hamburger, Scroll Reveal,
            FAQ Accordion, Contact Form submission
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ======================== PRELOADER ========================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Wait 2 seconds before hiding
        setTimeout(() => {
            preloader.classList.add('hide');
            // Remove from DOM after fade out transition (0.6s)
            setTimeout(() => {
                preloader.remove();
            }, 600);
        }, 1300);
    }

    // ======================== NAVBAR: scroll class ========================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ======================== HERO CAROUSEL ========================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;
    let slideInterval;
    let startX = 0;
    let isDragging = false;
    const heroSlider = document.getElementById('heroSlider');

    const goToSlide = (index) => {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };

    const nextSlideFn = () => goToSlide(currentSlide + 1);
    const prevSlideFn = () => goToSlide(currentSlide - 1);

    const startSlideTimer = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlideFn, 5000); // 5 seconds per slide
    };

    if (slides.length > 0) {
        prevBtn.addEventListener('click', () => {
            prevSlideFn();
            startSlideTimer();
        });
        nextBtn.addEventListener('click', () => {
            nextSlideFn();
            startSlideTimer();
        });
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                goToSlide(idx);
                startSlideTimer();
            });
        });

        // Touch Swipe Support
        heroSlider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            clearInterval(slideInterval);
        }, { passive: true });

        heroSlider.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (diff > 50) nextSlideFn();
            else if (diff < -50) prevSlideFn();

            isDragging = false;
            startSlideTimer();
        });

        startSlideTimer();
    }

    // ======================== HAMBURGER MENU ========================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('active');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('active');
        });
    });

    // ======================== SCROLL REVEAL ========================
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    // ======================== FAQ ACCORDION ========================
    const faqQuestions = document.querySelectorAll('.faq-q');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const isOpen = btn.classList.contains('open');

            // Close all
            faqQuestions.forEach(b => {
                b.classList.remove('open');
                const ans = b.nextElementSibling;
                ans.style.maxHeight = null;
            });

            // Open clicked if it was closed
            if (!isOpen) {
                btn.classList.add('open');
                const ans = btn.nextElementSibling;
                ans.style.maxHeight = ans.scrollHeight + 'px';
            }
        });
    });

    // Open first FAQ by default
    if (faqQuestions.length > 0) {
        faqQuestions[0].classList.add('open');
        const firstAns = faqQuestions[0].nextElementSibling;
        firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
    }

    // ======================== THYROID QUIZ ========================
    const btnScoreQuiz = document.getElementById('btnScoreQuiz');
    const btnRestartQuiz = document.getElementById('btnRestartQuiz');
    const quizForm = document.getElementById('thyroidQuizForm');
    const quizContainer = document.getElementById('quizContainer');
    const quizResult = document.getElementById('quizResult');
    const quizResultTitle = document.getElementById('quizResultTitle');
    const quizResultDesc = document.getElementById('quizResultDesc');

    if (btnScoreQuiz) {
        btnScoreQuiz.addEventListener('click', () => {
            const formData = new FormData(quizForm);
            let yesCount = 0;
            let answered = 0;

            for (let i = 1; i <= 5; i++) {
                const val = formData.get('q' + i);
                if (val) answered++;
                if (val === 'yes') yesCount++;
            }

            if (answered < 5) {
                alert('กรุณาตอบคำถามให้ครบทั้ง 5 ข้อ เพื่อผลการประเมินที่แม่นยำครับ');
                return;
            }

            quizContainer.style.display = 'none';
            quizResult.style.display = 'block';

            if (yesCount >= 3) {
                quizResultTitle.textContent = 'พบความเสี่ยงโรคไทรอยด์ ⚠️';
                quizResultTitle.style.color = '#e74c3c';
                quizResultDesc.innerHTML = `คุณมีอาการที่สอดคล้องกับโรคไทรอยด์หลายข้อ (${yesCount}/5 สัญญาณเตือน)<br> แนะนำให้นัดหมายเพื่อพบแพทย์และเจาะเลือดตรวจอย่างละเอียดครับ`;
            } else if (yesCount >= 1) {
                quizResultTitle.textContent = 'มีความเสี่ยงเล็กน้อย 🧐';
                quizResultTitle.style.color = '#f39c12';
                quizResultDesc.innerHTML = `อาการบางอย่างอาจเกิดจากความเครียดหรือพักผ่อนน้อย<br>แต่ถ้าอาการยังคงอยู่หรือรบกวนชีวิตประจำวัน แนะนำให้ปรึกษาแพทย์ครับ`;
            } else {
                quizResultTitle.textContent = 'ความเสี่ยงต่ำ 💚';
                quizResultTitle.style.color = '#27ae60';
                quizResultDesc.innerHTML = `คุณยังไม่มีสัญญาณเตือนที่ชัดเจนของโรคไทรอยด์<br>ดูแลสุขภาพและพักผ่อนให้เพียงพอนะครับ`;
            }
        });

        btnRestartQuiz.addEventListener('click', () => {
            quizForm.reset();
            quizContainer.style.display = 'block';
            quizResult.style.display = 'none';
        });
    }

    // ======================== CONTACT FORM ========================
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('form-submit-btn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = form.name.value.trim();
            if (!name) return;

            // Simulate submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'กำลังส่ง...';
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                form.innerHTML = `
                    <div style="text-align:center; padding: 3rem 1rem;">
                        <span class="material-icons-outlined" style="font-size:3.5rem; color:var(--teal); display:block; margin-bottom:1rem;">check_circle</span>
                        <h3 style="color:var(--navy); margin-bottom:0.75rem;">ส่งคำขอเรียบร้อยแล้ว!</h3>
                        <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.7;">
                            ขอบคุณ <strong>${name}</strong> ที่ไว้วางใจ THYROIDMAN Clinic<br>
                            เจ้าหน้าที่จะติดต่อกลับภายใน 24 ชั่วโมง
                        </p>
                    </div>
                `;
            }, 1200);
        });
    }

    // ======================== SMOOTH ACTIVE NAV ========================
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navAnchors.forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => sectionObserver.observe(s));

});
