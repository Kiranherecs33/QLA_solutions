document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DOM ELEMENT SELECTORS ---
    const topBar = document.querySelector('.top-bar');
    const mobileMenuToggleBtn = document.getElementById('mobile-menu-toggle-btn');
    const mobileNavPanel = document.getElementById('mobile-nav');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close-btn');
    const mobileNavPanelLinks = document.querySelectorAll('.mobile-nav-panel .mobile-nav-links a');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const sliderWrapper = document.getElementById('hero-slider');
    const animatedElementsOnScroll = document.querySelectorAll('.animate-on-scroll, .animate-text-group, .animate-on-scroll-group');
    const portfolioFilterButtons = document.querySelectorAll('.portfolio-filters .filter-btn');
    const portfolioGalleryItems = document.querySelectorAll('.portfolio-gallery-grid .gallery-item');
    const mainContactPageForm = document.getElementById('mainContactPageForm');
    const orderFormModal = document.getElementById('orderFormModal');
    const closeOrderModalBtn = document.getElementById('closeOrderModal');
    const planOrderForm = document.getElementById('planOrderForm');
    const choosePlanButtons = document.querySelectorAll('.btn-choose-plan');
    const pricingCards = document.querySelectorAll('.pricing-card');

    // --- 2. GENERAL UI & NAVIGATION ---
    const closeMobileMenu = () => { if (mobileNavPanel) { mobileNavPanel.classList.remove('open'); document.body.style.overflow = ''; } };
    if (topBar) { window.addEventListener('scroll', () => { document.body.classList.toggle('scrolled', window.scrollY > (getComputedStyle(topBar).display !== 'none' ? topBar.offsetHeight : 0)); }); }
    if (mobileMenuToggleBtn && mobileNavPanel && mobileMenuCloseBtn) {
        mobileMenuToggleBtn.addEventListener('click', () => { mobileNavPanel.classList.add('open'); document.body.style.overflow = 'hidden'; });
        mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
    }
    mobileNavPanelLinks.forEach(link => { link.addEventListener('click', closeMobileMenu); });
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => { scrollToTopBtn.classList.toggle('visible', document.body.scrollTop > 200 || document.documentElement.scrollTop > 200); });
        scrollToTopBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    // --- 3. HERO SLIDER LOGIC ---
    if (sliderWrapper) {
        const slidesData = [
            { image: 'assets/slide1.jpg', content: { subHeading: 'Welcome to QLA Solutions', mainHeading: 'Designs That Talk. Experiences That Matter', description: 'With 100+ skilled engineers and over a decade of experience, we deliver top-tier digital products.' } },
            { image: 'assets/slide2.jpg', content: { subHeading: 'We Build What the Future Needs', mainHeading: 'END-TO-END DEVELOPMENT', description: 'From concept to launch, we deliver robust and scalable solutions tailored to your business needs.' } },
            { image: 'assets/slide3.jpg', content: { subHeading: 'Driven by Quality, Trusted by Many', mainHeading: 'SOFTWARE IT OUTSOURCING', description: 'Partner with us to leverage our expertise and drive your project forward with confidence and excellence.' } }
        ];
        let currentSlideIndex = 0, autoSlideInterval;
        const slidesContainer = sliderWrapper.querySelector('.hero-slides-container');
        if (slidesContainer) {
            slidesContainer.innerHTML = slidesData.map(slide => `<div class="hero-slide-item" style="background-image: url('${slide.image}')"><div class="hero-overlay"></div><div class="hero-content"><p class="sub-heading content-animate-init">${slide.content.subHeading}</p><h1 class="main-heading content-animate-init">${slide.content.mainHeading}</h1><p class="description content-animate-init">${slide.content.description}</p><a href="about.html" class="btn btn-hero content-animate-init">LEARN MORE</a></div></div>`).join('');
            const allSlides = slidesContainer.querySelectorAll('.hero-slide-item');
            const totalSlides = allSlides.length;
            slidesContainer.style.width = `${totalSlides * 100}%`;
            allSlides.forEach(item => { item.style.width = `${100 / totalSlides}%`; });
            const manageSlideContentAnimation = (slideEl, action) => {
                slideEl.querySelectorAll('.hero-content > *').forEach(el => {
                    el.classList.remove('content-animate-final', 'content-animate-init');
                    void el.offsetWidth;
                    el.classList.add('content-animate-init');
                    if (action === 'animateIn') setTimeout(() => el.classList.add('content-animate-final'), 50);
                });
            };
            const goToSlide = (index) => {
                slidesContainer.style.transform = `translateX(-${index * (100 / totalSlides)}%)`;
                allSlides.forEach((slide, i) => manageSlideContentAnimation(slide, i === index ? 'animateIn' : 'reset'));
                currentSlideIndex = index;
            };
            const nextSlide = () => goToSlide((currentSlideIndex + 1) % totalSlides);
            const startAutoSlide = () => { clearInterval(autoSlideInterval); autoSlideInterval = setInterval(nextSlide, 5000); };
            setTimeout(() => { goToSlide(0); startAutoSlide(); }, 100);
        }
    }
    
    // --- 4. ANIMATIONS ON SCROLL ---
    const animateValue = (el, start, end, duration) => { let startTimestamp = null; const step = ts => { if (!startTimestamp) startTimestamp = ts; const p = Math.min((ts - startTimestamp) / duration, 1); el.textContent = Math.floor(p * (end - start) + start); if (p < 1) window.requestAnimationFrame(step); else el.textContent = end; }; window.requestAnimationFrame(step); };
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                entry.target.querySelectorAll('.stat-number, .stat-number-large').forEach(numEl => { if (!numEl.dataset.animated) { const target = parseInt(numEl.dataset.target, 10); if (!isNaN(target)) { animateValue(numEl, 0, target, 2000); numEl.dataset.animated = "true"; } } });
                entry.target.querySelectorAll('.skill-item.animate-progress-bar').forEach(skillItem => {
                    if (!skillItem.dataset.animated) {
                        const bar = skillItem.querySelector('.progress-bar-fill');
                        const percentEl = skillItem.querySelector('.skill-percentage');
                        if (bar && percentEl) { bar.style.width = bar.dataset.width + '%'; animateValue(percentEl, 0, parseInt(percentEl.dataset.value, 10), 1500); skillItem.dataset.animated = "true"; }
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    };
    const animationObserver = new IntersectionObserver(observerCallback, { threshold: 0.2 });
    animatedElementsOnScroll.forEach(el => { if(el) animationObserver.observe(el); });

    // --- 5. PORTFOLIO FILTERING ---
    if (portfolioFilterButtons.length > 0) { portfolioFilterButtons.forEach(button => { button.addEventListener('click', function() { portfolioFilterButtons.forEach(btn => btn.classList.remove('active')); this.classList.add('active'); const filter = this.dataset.filter; portfolioGalleryItems.forEach(item => { item.style.display = (filter === 'all' || item.classList.contains(filter)) ? 'block' : 'none'; }); }); }); }

    // --- 6. FORMS HANDLING (WITH REAL BACKEND) ---
    const handleFormSubmit = async (form, url) => {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        try {
            const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
            if (!response.ok) throw new Error(`Server error: ${response.status}`);
            const result = await response.json();
            alert(result.message);
            if (result.success) { form.reset(); if (form.id === 'planOrderForm') closeOrderModal(); }
        } catch (error) {
            console.error('Form Submit Error:', error);
            alert('An error occurred. Please check the console.');
        } finally {
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        }
    };

    if (mainContactPageForm) { mainContactPageForm.addEventListener('submit', (e) => { e.preventDefault(); handleFormSubmit(mainContactPageForm, '/api/submit_contact_form.php'); }); }
    const openOrderModal = (planName, planPrice) => {
        const nameEl = document.getElementById('selectedPlanNameModal'), nameInput = document.getElementById('orderFormPlanName'), priceInput = document.getElementById('orderFormPlanPrice');
        if (nameEl && nameInput && priceInput) { nameEl.textContent = planName; nameInput.value = planName; priceInput.value = planPrice; orderFormModal.classList.add('show'); document.body.style.overflow = 'hidden'; }
    };
    const closeOrderModal = () => { if (orderFormModal) { orderFormModal.classList.remove('show'); document.body.style.overflow = ''; } };
    if (choosePlanButtons.length > 0) { choosePlanButtons.forEach(button => { button.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openOrderModal(button.dataset.planName, button.dataset.planPrice); }); }); }
    if (pricingCards.length > 0) { pricingCards.forEach(card => { card.addEventListener('click', (e) => { if(!e.target.closest('.btn-choose-plan')) openOrderModal(card.dataset.planName, card.dataset.planPrice); }); }); }
    if(closeOrderModalBtn) closeOrderModalBtn.addEventListener('click', closeOrderModal);
    if(orderFormModal) orderFormModal.addEventListener('click', (e) => { if(e.target === orderFormModal) closeOrderModal(); });
    if (planOrderForm) { planOrderForm.addEventListener('submit', (e) => { e.preventDefault(); handleFormSubmit(planOrderForm, '/api/submit_plan_order.php'); }); }
});