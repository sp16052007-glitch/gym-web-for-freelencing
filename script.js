document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       MOBILE MENU TOGGLE
       ========================================================================== */
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const links = document.querySelectorAll(".nav-link, .nav-cta");

    const toggleMenu = () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    };

    const closeMenu = () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    };

    hamburger.addEventListener("click", toggleMenu);
    links.forEach(link => link.addEventListener("click", closeMenu));


    /* ==========================================================================
       STICKY NAVBAR
       ========================================================================== */
    const header = document.querySelector(".navbar-container");
    const adjustNavBg = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", adjustNavBg);
    adjustNavBg(); // Execute on initial load


    /* ==========================================================================
       ACTIVE NAV LINK HIGHLIGHTING WHILE SCROLLING
       ========================================================================== */
    const sections = document.querySelectorAll("section");
    const navElements = document.querySelectorAll(".nav-link");

    const highlightActiveNav = () => {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150; // offset adjustment
            const sectionId = section.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navElements.forEach(elem => {
                    elem.classList.remove("active");
                    if (elem.getAttribute("href") === `#${sectionId}`) {
                        elem.classList.add("active");
                    }
                });
            }
        });
    };
    window.addEventListener("scroll", highlightActiveNav);


    /* ==========================================================================
       SCROLL REVEAL INTERSECTION OBSERVER
       ========================================================================== */
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(elem => revealObserver.observe(elem));


    /* ==========================================================================
       STATS COUNTER ANIMATION
       ========================================================================== */
    const statsSection = document.querySelector(".stats-container");
    const statNumbers = document.querySelectorAll(".stat-number");
    let hasCounted = false;

    const runCounters = () => {
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute("data-target"), 10);
            const duration = 2000; // Total run duration in milliseconds
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                const currentVal = Math.floor(progress * target);

                if (target >= 1000) {
                    // Formats high numbers into human readable text (e.g. 5K+)
                    num.textContent = `${(currentVal / 1000).toFixed(1)}K+`;
                } else {
                    num.textContent = `${currentVal}+`;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    num.textContent = target >= 1000 ? `${(target/1000).toFixed(0)}K+` : `${target}+`;
                }
            };
            requestAnimationFrame(updateCount);
        });
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                runCounters();
                hasCounted = true;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       BMI CALCULATOR WORKFLOW
       ========================================================================== */
    const bmiForm = document.getElementById("bmiForm");
    const bmiResultCard = document.getElementById("bmiResult");
    const bmiValueSpan = document.getElementById("bmiValue");
    const bmiCategorySpan = document.getElementById("bmiCategory");
    const bmiFeedbackP = document.getElementById("bmiFeedback");

    bmiForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const heightVal = parseFloat(document.getElementById("height").value);
        const weightVal = parseFloat(document.getElementById("weight").value);

        if (!heightVal || !weightVal) return;

        // Convert Height to Meters
        const heightInMeters = heightVal / 100;
        const bmi = (weightVal / (heightInMeters * heightInMeters)).toFixed(1);

        let category = "";
        let feedback = "";

        if (bmi < 18.5) {
            category = "Underweight";
            feedback = "Based on basic configurations, you are currently in the underweight segment. Focus on structured calorie intake aligned with clean protein builds.";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = "Normal Weight";
            feedback = "You show clean baseline body mass structures. Maintain regular training patterns and consistent macro distribution protocols.";
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = "Overweight";
            feedback = "Based on relative ranges, your score sits within the overweight category. Combine moderate cardio and clean calorie management structures.";
        } else {
            category = "Obesity Range";
            feedback = "Consistent metabolic conditioning and structural load planning can assist in systematically optimizing performance weight goals.";
        }

        bmiValueSpan.textContent = bmi;
        bmiCategorySpan.textContent = category;
        bmiFeedbackP.textContent = feedback;

        // Animate result presentation safely
        bmiResultCard.classList.remove("hidden");
        bmiResultCard.style.animation = "slideInUp 0.4s ease forwards";
    });


    /* ==========================================================================
       TESTIMONIAL CAROUSEL SLIDER
       ========================================================================== */
    const track = document.getElementById("testimonialTrack");
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById("carouselNext");
    const prevBtn = document.getElementById("carouselPrev");

    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    let autoSlideTimer;

    const moveSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentSlideIndex = index;
    };

    const handleNext = () => {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= totalSlides) nextIndex = 0;
        moveSlide(nextIndex);
        resetAutoTimer();
    };

    const handlePrev = () => {
        let prevIndex = currentSlideIndex - 1;
        if (prevIndex < 0) prevIndex = totalSlides - 1;
        moveSlide(prevIndex);
        resetAutoTimer();
    };

    const startAutoSlide = () => {
        autoSlideTimer = setInterval(() => {
            let nextIndex = currentSlideIndex + 1;
            if (nextIndex >= totalSlides) nextIndex = 0;
            moveSlide(nextIndex);
        }, 5000);
    };

    const resetAutoTimer = () => {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    };

    nextBtn.addEventListener("click", handleNext);
    prevBtn.addEventListener("click", handlePrev);

    // Run Slider setup initially
    startAutoSlide();


    /* ==========================================================================
       TOAST NOTIFICATIONS (Success/Info Alerts)
       ========================================================================== */
    const showToast = (message, type = "success") => {
        // Destroy existing toasts to avoid cluttered rendering
        const oldToasts = document.querySelectorAll(".toast");
        oldToasts.forEach(t => t.remove());

        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;
        
        const icon = type === "success" ? "fa-circle-check" : "fa-circle-info";
        toast.innerHTML = `
            <i class="fa-solid ${icon}"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(toast);

        // Auto remove element matching styles fade animations
        setTimeout(() => {
            toast.remove();
        }, 5000);
    };


    /* ==========================================================================
       PRICING BUTTON ACTIONS
       ========================================================================== */
    const pricingButtons = document.querySelectorAll(".plan-btn");
    pricingButtons.forEach(button => {
        button.addEventListener("click", () => {
            const planName = button.getAttribute("data-plan");
            showToast(`Thank you! Access initialized for our '${planName}' membership scheme.`, "success");
        });
    });


    /* ==========================================================================
       CONTACT FORM VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById("contactForm");

    const validateField = (input, errorElement, validationFn) => {
        const value = input.value.trim();
        const isValid = validationFn(value);
        const parent = input.parentElement;

        if (!isValid) {
            parent.classList.add("invalid");
        } else {
            parent.classList.remove("invalid");
        }
        return isValid;
    };

    // Regex Checks
    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    };
    const validatePhone = (phone) => {
        const re = /^[0-9]{10}$/;
        return re.test(phone);
    };

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const phoneInput = document.getElementById("phone");
        const messageInput = document.getElementById("message");

        const isNameValid = validateField(nameInput, null, val => val.length > 0);
        const isEmailValid = validateField(emailInput, null, validateEmail);
        const isPhoneValid = validateField(phoneInput, null, validatePhone);
        const isMsgValid = validateField(messageInput, null, val => val.length > 0);

        if (isNameValid && isEmailValid && isPhoneValid && isMsgValid) {
            showToast("Your contact request is successfully sent. We'll be in touch shortly!", "success");
            contactForm.reset();
        } else {
            showToast("Please complete form fields accurately before submission.", "info");
        }
    });


    /* ==========================================================================
       NEWSLETTER FORM SUBMISSION
       ========================================================================== */
    const newsletterForm = document.getElementById("newsletterForm");
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector("input");
        if (validateEmail(emailInput.value.trim())) {
            showToast("Email successfully added to distribution configurations.", "success");
            newsletterForm.reset();
        } else {
            showToast("Please enter a valid email format.", "info");
        }
    });


    /* ==========================================================================
       BACK TO TOP BUTTON
       ========================================================================== */
    const backToTopBtn = document.getElementById("backToTop");
    const checkScrollPosition = () => {
        if (window.pageYOffset > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    };

    window.addEventListener("scroll", checkScrollPosition);

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});