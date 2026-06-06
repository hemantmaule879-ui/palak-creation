/* ==========================================================================
   PALAK CREATION - LUXURY PORTFOLIO WEBSITE JAVASCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. PRELOADER & HERO REVEAL
    // ==========================================
    const preloader = document.getElementById("preloader");
    const heroContent = document.getElementById("heroContent") || document.querySelector(".hero-content");
    
    window.addEventListener("load", () => {
        // Fade out preloader
        if (preloader) {
            preloader.classList.add("fade-out");
            setTimeout(() => {
                preloader.remove();
                // Reveal Hero content after preloader is gone
                if (heroContent) {
                    heroContent.classList.add("reveal");
                }
            }, 600);
        }
    });

    // Fallback if window load takes too long (e.g. slow image fetch)
    setTimeout(() => {
        if (preloader && !preloader.classList.contains("fade-out")) {
            preloader.classList.add("fade-out");
            setTimeout(() => {
                preloader.remove();
                if (heroContent) heroContent.classList.add("reveal");
            }, 600);
        }
    }, 3000);

    // ==========================================
    // 2. STICKY HEADER & NAV SCROLL
    // ==========================================
    const header = document.getElementById("header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    
    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY;
        
        // Sticky Header shrink
        if (scrollPos > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        
        // Active Link Highlighting on Scroll
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });

    // Mobile Navigation Drawer Toggle
    const mobileNavToggle = document.getElementById("mobileNavToggle");
    const navMenu = document.getElementById("navMenu");
    
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener("click", () => {
            mobileNavToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
        
        // Close menu on link click (mobile)
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileNavToggle.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    // Smooth scroll for all scroll-to anchors
    const scrollLinks = document.querySelectorAll('.scroll-to, .nav-menu a, .footer-links a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            const targetId = this.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // ==========================================
    // 3. HERO SLIDESHOW
    // ==========================================
    const slides = document.querySelectorAll(".hero-slide");
    let currentSlide = 0;
    const slideInterval = 6000; // 6 seconds per slide
    
    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, slideInterval);
    }

    // ==========================================
    // 4. INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================
    const revealElements = document.querySelectorAll(".animate-on-scroll");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // ==========================================
    // 5. PORTFOLIO DATA & DYNAMIC MASONRY
    // ==========================================
    const portfolioGrid = document.getElementById("portfolioGrid");
    
    // Curated high-quality Unsplash image database matching all requirements
    const portfolioItems = [
        {
            id: 1,
            title: "Royal Union Vows",
            category: "wedding",
            img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
            desc: "A majestic heritage wedding frame capturing luxury couple vows in Udaipur."
        },
        {
            id: 2,
            title: "Golden Hour Glow",
            category: "pre-wedding",
            img: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=800&q=80",
            desc: "Scenic sunset stroll framing romance in forest paths."
        },
        {
            id: 3,
            title: "The Promise Details",
            category: "engagement",
            img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
            desc: "Close-up detail capture of luxury engagement rings."
        },
        {
            id: 4,
            title: "Graceful Beginnings",
            category: "maternity",
            img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
            desc: "Muted portrait of an expecting mother in customized couture."
        },
        {
            id: 5,
            title: "Little Slumber",
            category: "baby",
            img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
            desc: "Sleeping newborn baby portrait framed in soft natural linen."
        },
        {
            id: 6,
            title: "Avant-Garde Look",
            category: "fashion",
            img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
            desc: "Designer apparel portfolio shoot focusing on creative movement."
        },
        {
            id: 7,
            title: "Deep Expressions",
            category: "portrait",
            img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
            desc: "Stunning studio close-up portrait exploring natural eyes."
        },
        {
            id: 8,
            title: "Gala Banquet Setup",
            category: "event",
            img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
            desc: "Vibrant lighting and event design details of a luxury banquet launch."
        },
        {
            id: 9,
            title: "Executive Architecture",
            category: "corporate",
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
            desc: "Modern skyscraper and office corporate scale view."
        },
        {
            id: 10,
            title: "Autumn Ribbon Path",
            category: "drone",
            img: "https://images.unsplash.com/photo-1473442247414-75b3b16be515?auto=format&fit=crop&w=800&q=80",
            desc: "High altitude aerial drone road frame in gold autumn woods."
        },
        {
            id: 11,
            title: "Deep Atmospheric Mystique",
            category: "cinematic",
            img: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=800&q=80",
            desc: "Dark cinematic visual expressing deep moods and scale."
        },
        {
            id: 12,
            title: "Under the Veil",
            category: "wedding",
            img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
            desc: "Candid veil photo capturing the bride and groom sharing a quiet smile."
        },
        {
            id: 13,
            title: "Wanderlust Whispers",
            category: "pre-wedding",
            img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
            desc: "Golden hour sunset couple portrait session by the water."
        },
        {
            id: 14,
            title: "Playful Sunshine",
            category: "baby",
            img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
            desc: "Bright smiles and expressions of a toddler outdoor shoot."
        },
        {
            id: 15,
            title: "Symphony of Lights",
            category: "cinematic",
            img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
            desc: "Neon illumination framing high contrast moody portraits."
        },
        {
            id: 16,
            title: "Coastal Tide Curves",
            category: "drone",
            img: "https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=800&q=80",
            desc: "Bird's eye drone shot mapping rocky beaches and crashing foam waves."
        },
        {
            id: 17,
            title: "Heritage Fort Retort",
            category: "wedding",
            img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
            desc: "Royal wedding photoshoot at the historic arches."
        },
        {
            id: 18,
            title: "Studio Executive Profile",
            category: "corporate",
            img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
            desc: "Professional executive headshot highlighting focus and confidence."
        }
    ];

    // Build the grid items HTML
    function buildPortfolio() {
        if (!portfolioGrid) return;
        
        portfolioGrid.innerHTML = "";
        portfolioItems.forEach((item, index) => {
            const itemHTML = `
                <div class="portfolio-item animate-on-scroll" data-category="${item.category}" data-index="${index}">
                    <div class="portfolio-item-inner">
                        <img src="${item.img}" alt="${item.title}" loading="lazy">
                        <div class="portfolio-item-overlay">
                            <div class="portfolio-view-icon"><i class="fa-solid fa-expand"></i></div>
                            <div class="portfolio-item-info">
                                <h4 class="portfolio-item-title font-serif">${item.title}</h4>
                                <span class="portfolio-item-cat">${item.category.replace("-", " ")}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            portfolioGrid.insertAdjacentHTML("beforeend", itemHTML);
        });

        // Trigger observer on newly injected elements
        const newElements = portfolioGrid.querySelectorAll(".animate-on-scroll");
        newElements.forEach(elem => revealObserver.observe(elem));
    }

    buildPortfolio();

    // Portfolio Filtering Logic
    const filterButtons = document.querySelectorAll(".filter-btn");
    
    filterButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Toggle active class on buttons
            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");
            
            const filterValue = this.getAttribute("data-filter");
            const portfolioCards = document.querySelectorAll(".portfolio-item");
            
            portfolioCards.forEach(card => {
                const cardCat = card.getAttribute("data-category");
                
                if (filterValue === "all" || cardCat === filterValue) {
                    card.classList.remove("filtered-out");
                    // Quick animation refresh
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    card.classList.add("filtered-out");
                }
            });
        });
    });

    // ==========================================
    // 6. PREMIUM LIGHTBOX SYSTEM
    // ==========================================
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");
    
    // Zoom / Rotate tools
    const zoomInBtn = document.getElementById("lightboxZoomIn");
    const zoomOutBtn = document.getElementById("lightboxZoomOut");
    const rotateBtn = document.getElementById("lightboxRotate");
    
    let activeList = [...portfolioItems]; // Matches currently filtered view
    let activeIdx = 0;
    let zoomLevel = 1;
    let rotationAngle = 0;

    // Open Lightbox on image click
    if (portfolioGrid) {
        portfolioGrid.addEventListener("click", (e) => {
            const clickedItem = e.target.closest(".portfolio-item");
            if (clickedItem) {
                const index = parseInt(clickedItem.getAttribute("data-index"));
                const currentFilter = document.querySelector(".filter-btn.active").getAttribute("data-filter");
                
                // Get list of active images currently visible
                if (currentFilter === "all") {
                    activeList = [...portfolioItems];
                    activeIdx = index;
                } else {
                    activeList = portfolioItems.filter(item => item.category === currentFilter);
                    const clickedItemData = portfolioItems[index];
                    activeIdx = activeList.findIndex(item => item.id === clickedItemData.id);
                }
                
                openLightbox(activeIdx);
            }
        });
    }

    function openLightbox(index) {
        if (!lightbox || !lightboxImg) return;
        
        zoomLevel = 1;
        rotationAngle = 0;
        updateImageTransform();
        
        const item = activeList[index];
        lightboxImg.src = item.img;
        lightboxTitle.textContent = item.title;
        lightboxCategory.textContent = item.category.replace("-", " ") + " - " + item.desc;
        
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden"; // Stop page scroll
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("active");
        document.body.style.overflow = ""; // Enable page scroll
        // Hide sharing popover if open
        const shareOptions = document.getElementById("shareOptions");
        if (shareOptions) shareOptions.classList.remove("active");
    }

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
        // Close on clicking outside the content
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target.classList.contains("lightbox-content-wrap")) {
                closeLightbox();
            }
        });
    }

    // Lightbox Controls (Next/Prev)
    function showNextImage() {
        if (activeList.length <= 1) return;
        activeIdx = (activeIdx + 1) % activeList.length;
        openLightbox(activeIdx);
    }

    function showPrevImage() {
        if (activeList.length <= 1) return;
        activeIdx = (activeIdx - 1 + activeList.length) % activeList.length;
        openLightbox(activeIdx);
    }

    if (lightboxNext) lightboxNext.addEventListener("click", showNextImage);
    if (lightboxPrev) lightboxPrev.addEventListener("click", showPrevImage);

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (lightbox && lightbox.classList.contains("active")) {
            if (e.key === "ArrowRight") showNextImage();
            if (e.key === "ArrowLeft") showPrevImage();
            if (e.key === "Escape") closeLightbox();
        }
    });

    // Zoom & Rotate Mechanics
    function updateImageTransform() {
        if (lightboxImg) {
            lightboxImg.style.transform = `scale(${zoomLevel}) rotate(${rotationAngle}deg)`;
        }
    }

    if (zoomInBtn) {
        zoomInBtn.addEventListener("click", () => {
            if (zoomLevel < 3) {
                zoomLevel += 0.25;
                updateImageTransform();
            }
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener("click", () => {
            if (zoomLevel > 0.5) {
                zoomLevel -= 0.25;
                updateImageTransform();
            }
        });
    }

    if (rotateBtn) {
        rotateBtn.addEventListener("click", () => {
            rotationAngle = (rotationAngle + 90) % 360;
            updateImageTransform();
        });
    }

    // Social Sharing Popover in Lightbox
    const shareBtn = document.getElementById("lightboxShare");
    const shareOptions = document.getElementById("shareOptions");
    
    if (shareBtn && shareOptions) {
        shareBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            shareOptions.classList.toggle("active");
        });
        
        // Close share dropdown on document click
        document.addEventListener("click", () => {
            shareOptions.classList.remove("active");
        });
    }

    // Wire Share Links
    const shareFB = document.getElementById("shareFB");
    const shareTW = document.getElementById("shareTW");
    const sharePIN = document.getElementById("sharePIN");
    const shareCopy = document.getElementById("shareCopy");

    if (shareFB) {
        shareFB.addEventListener("click", function(e) {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
        });
    }

    if (shareTW) {
        shareTW.addEventListener("click", function(e) {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            const text = encodeURIComponent(`Check out this breathtaking photography from Palak Creation portfolio!`);
            window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
        });
    }

    if (sharePIN) {
        sharePIN.addEventListener("click", function(e) {
            e.preventDefault();
            const currentImg = activeList[activeIdx].img;
            const url = encodeURIComponent(window.location.href);
            const media = encodeURIComponent(currentImg);
            const desc = encodeURIComponent(activeList[activeIdx].title + " - Palak Creation Photography");
            window.open(`https://pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${desc}`, "_blank");
        });
    }

    if (shareCopy) {
        shareCopy.addEventListener("click", function(e) {
            e.preventDefault();
            const dummy = document.createElement("input");
            document.body.appendChild(dummy);
            dummy.value = activeList[activeIdx].img; // Copies direct photo link
            dummy.select();
            document.execCommand("copy");
            document.body.removeChild(dummy);
            
            const origHTML = this.innerHTML;
            this.innerHTML = `<i class="fa-solid fa-check text-success"></i> Link Copied!`;
            setTimeout(() => {
                this.innerHTML = origHTML;
            }, 2000);
        });
    }

    // ==========================================
    // 7. ANIMATED STATISTICS COUNTERS
    // ==========================================
    const statsGrid = document.getElementById("statsGrid");
    const statNumbers = document.querySelectorAll(".stat-number");
    let countersStarted = false;

    function startCounters() {
        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"));
            const suffix = counter.getAttribute("data-suffix") || "";
            const divisor = parseInt(counter.getAttribute("data-divisor")) || 1;
            const duration = 2000; // 2 seconds counting animation
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quadratic progress formula
                const easeValue = progress * (2 - progress);
                const currentValue = Math.floor(easeValue * target);
                
                // Format display text (e.g. 150000 with divisor 1000 turns to 150 + k+ suffix)
                const displayVal = Math.floor(currentValue / divisor);
                counter.textContent = displayVal + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = Math.floor(target / divisor) + suffix;
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }

    if (statsGrid) {
        const statsObserver = new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
                statsObserver.unobserve(statsGrid);
            }
        }, { threshold: 0.1 });
        
        statsObserver.observe(statsGrid);
    }

    // ==========================================
    // 8. TESTIMONIALS SLIDER CAROUSEL
    // ==========================================
    const testimonialsSlider = document.getElementById("testimonialsSlider");
    const testimonialSlides = document.querySelectorAll(".testimonial-slide");
    const prevTestimonial = document.getElementById("prevTestimonial");
    const nextTestimonial = document.getElementById("nextTestimonial");
    const sliderDotsContainer = document.getElementById("sliderDots");
    let currentTestimonialIdx = 0;
    let testimonialInterval;

    if (testimonialSlides.length > 0) {
        // Build dots dynamically
        testimonialSlides.forEach((_, index) => {
            const dot = document.createElement("div");
            dot.className = `slider-dot ${index === 0 ? "active" : ""}`;
            dot.setAttribute("data-slide", index);
            sliderDotsContainer.appendChild(dot);
            
            // Dot click event
            dot.addEventListener("click", () => {
                gotoTestimonial(index);
                resetTestimonialTimer();
            });
        });

        const dots = document.querySelectorAll(".slider-dot");

        function updateTestimonialSlides() {
            testimonialSlides.forEach((slide, idx) => {
                slide.classList.remove("active");
                dots[idx].classList.remove("active");
                if (idx === currentTestimonialIdx) {
                    slide.classList.add("active");
                    dots[idx].classList.add("active");
                }
            });
        }

        function gotoTestimonial(index) {
            currentTestimonialIdx = index;
            updateTestimonialSlides();
        }

        function nextTestimonialSlide() {
            currentTestimonialIdx = (currentTestimonialIdx + 1) % testimonialSlides.length;
            updateTestimonialSlides();
        }

        function prevTestimonialSlide() {
            currentTestimonialIdx = (currentTestimonialIdx - 1 + testimonialSlides.length) % testimonialSlides.length;
            updateTestimonialSlides();
        }

        if (nextTestimonial) {
            nextTestimonial.addEventListener("click", () => {
                nextTestimonialSlide();
                resetTestimonialTimer();
            });
        }

        if (prevTestimonial) {
            prevTestimonial.addEventListener("click", () => {
                prevTestimonialSlide();
                resetTestimonialTimer();
            });
        }

        // Auto transition timer
        function startTestimonialTimer() {
            testimonialInterval = setInterval(nextTestimonialSlide, 8000); // 8 seconds per client quote
        }

        function resetTestimonialTimer() {
            clearInterval(testimonialInterval);
            startTestimonialTimer();
        }

        startTestimonialTimer();
    }

    // ==========================================
    // 9. DYNAMIC BLOG ARTICLES POPUPS
    // ==========================================
    const blogModal = document.getElementById("blogModal");
    const blogModalBody = document.getElementById("blogModalBody");
    const blogModalClose = document.getElementById("blogModalClose");

    const blogData = {
        1: {
            category: "Wedding Tips",
            date: "May 28, 2026",
            title: "Top 10 Destination Wedding Venues in Rajasthan",
            img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
            content: `
                <p>Rajasthan, the land of kingdoms and grand heritage, remains the ultimate destination for luxury weddings. With its magnificent palaces, sand-colored forts, and tranquil lakes, the royal state provides an unmatchable cinematic backdrop for photography.</p>
                
                <p>As photographers who have documented over 100 weddings across India, we have compiled the ultimate list of top heritage locations that photograph like a royal dream.</p>
                
                <h4>1. The City Palace, Udaipur</h4>
                <p>Framed by Lake Pichola, this architectural giant offers a blend of Rajasthani and Mughal designs. The lighting in the courtyards at 4:00 PM creates beautiful editorial shadows that are perfect for bride and groom portraits.</p>
                
                <blockquote>“Udaipur weddings capture a unique blend of heritage and water reflections that look incredibly premium.”</blockquote>

                <h4>2. Rambagh Palace, Jaipur</h4>
                <p>Often referred to as the 'Jewel of Jaipur', the symmetry of the gardens and the majestic presence of peacocks give frames a surreal, romantic atmosphere. We recommend using telephoto portrait lenses here to separate the couple from the grand scale of the palace walls.</p>
                
                <h4>3. Suryagarh, Jaisalmer</h4>
                <p>If you dream of sand dunes, folk music, and warm ochre stone under a starry night, Jaisalmer's Suryagarh is unmatched. The desert lighting at sunset creates beautiful golden tones on the skin, which is why pre-weddings shoot here so beautifully.</p>
                
                <p>When planning your shoot schedule, always coordinate with your photography director to map the Sun's angles across these heritage properties. Happy planning!</p>
            `
        },
        2: {
            category: "Pre-Wedding Guidance",
            date: "May 14, 2026",
            title: "What to Wear for Your Pre-Wedding Photoshoot",
            img: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=1200&q=80",
            content: `
                <p>One of the most frequent questions couples ask us before their pre-wedding photoshoot is: <em>“What should we wear?”</em>. Wardrobe selection plays a crucial role in styling. A wrong clothing pattern can disrupt the composition, while the right fabric and colors can make the frames look like cinematic film stills.</p>
                
                <p>Here are our expert fashion tips to make your pre-wedding photographs look luxurious, comfortable, and timeless.</p>
                
                <h4>1. Coordinate, Don't Match</h4>
                <p>Gone are the days of wearing matching blue shirts or identical colors. Instead, focus on color palettes that complement each other. For example, if the groom is wearing a navy blue blazer, the bride can wear a soft pastel champagne dress. Neutral tones like ivory, beige, soft emerald, and terracotta photograph beautifully in natural lighting.</p>
                
                <h4>2. Embrace Movement with Fabric</h4>
                <p>Choose gowns or skirts made of flowy materials like chiffon, georgette, or silk. When the wind blows, these fabrics capture stunning motion. It allows the photographer to execute dramatic, romantic action frames as you run or walk through landscape elements.</p>
                
                <blockquote>“Movement in clothing translates directly into emotion on screen. A flowing gown catching the sea breeze is pure magic.”</blockquote>

                <h4>3. Limit Patterns and Large Logos</h4>
                <p>Avoid heavy checks, stripes, or shirts with prominent brand logos. These distract the viewer's eyes away from your facial expressions and emotional connections. Keep it solid and sophisticated.</p>
                
                <p>Lastly, ensure you have a comfortable pair of walking shoes to change into between locations. Trust your photographer, stay relaxed, and let your natural bond shine through!</p>
            `
        },
        3: {
            category: "Masterclass",
            date: "April 20, 2026",
            title: "Mastering Drone Angles in Landscape Photography",
            img: "https://images.unsplash.com/photo-1473442247414-75b3b16be515?auto=format&fit=crop&w=1200&q=80",
            content: `
                <p>Drone photography has revolutionized how we capture weddings and landscapes. By accessing high-angle bird's eye views, we can tell stories of scale, geometry, and environment that are impossible to capture from the ground.</p>
                
                <p>However, flying a camera in three dimensions requires a solid understanding of shadows, compositions, and safety. Here is a technical breakdown of drone landscape techniques.</p>
                
                <h4>1. The Top-Down Orthographic Perspective</h4>
                <p>Pointing the camera directly down (90 degrees) creates a flat, graphic view of roads, beaches, and structures. This angle eliminates the horizon, turning the world into shapes, textures, and lines. For example, an aerial view of a winding road in autumn forests or beach shorelines highlights the curve paths beautiful.</p>
                
                <h4>2. The Golden Hour Shadow Play</h4>
                <p>Flying during midday results in flat, uninspiring aerial images. Instead, plan drone flights during the golden hour (just after sunrise or before sunset). Since the Sun is low, elements like trees, buildings, and couples cast long, dramatic shadows. These shadows add depth and a 3D feel to your flat aerial canvas.</p>
                
                <blockquote>“An aerial shadow can be more interesting than the subject itself. Use the sun's low angle to sketch stories with shadow silhouettes.”</blockquote>

                <h4>3. The Foreground Depth Overlay</h4>
                <p>Don't just fly high up in the sky. To create cinematic scale, keep some elements (like tree branches, cliff edges) close to the drone lens in the foreground while keeping the main landscape in focus in the background. This creates a multi-layered parallax transition as the drone moves.</p>
                
                <p>Always respect local aviation rules, check wind speeds before launching, and seek permission when flying over private historic assets.</p>
            `
        }
    };

    function openBlog(id) {
        if (!blogModal || !blogModalBody || !blogData[id]) return;
        
        const post = blogData[id];
        blogModalBody.innerHTML = `
            <div class="blog-modal-header">
                <span class="blog-category">${post.category}</span>
                <span class="blog-date"><i class="fa-regular fa-calendar-days"></i> ${post.date}</span>
                <h2 class="blog-modal-title font-serif">${post.title}</h2>
            </div>
            <img src="${post.img}" alt="${post.title}" class="blog-modal-img">
            <div class="blog-modal-text">
                ${post.content}
            </div>
        `;
        
        blogModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    // Bind blog trigger clicks
    document.addEventListener("click", (e) => {
        const blogBtn = e.target.closest(".open-blog-btn");
        if (blogBtn) {
            e.preventDefault();
            const id = blogBtn.getAttribute("data-blog-id");
            openBlog(id);
        }
    });

    if (blogModalClose) {
        blogModalClose.addEventListener("click", () => {
            blogModal.classList.remove("active");
            document.body.style.overflow = "";
        });
        
        blogModal.addEventListener("click", (e) => {
            if (e.target === blogModal || e.target.classList.contains("modal-dialog")) {
                blogModal.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }

    // ==========================================
    // 10. PACKAGE LINK SYNC & PREFILL
    // ==========================================
    const bookingForm = document.getElementById("bookingForm");
    const eventTypeSelect = document.getElementById("event_type");
    
    // Booking CTA links from Services
    document.addEventListener("click", (e) => {
        const serviceLink = e.target.closest(".service-cta");
        if (serviceLink) {
            e.preventDefault();
            const serviceName = serviceLink.getAttribute("data-service");
            if (eventTypeSelect && serviceName) {
                // Match the dropdown value
                eventTypeSelect.value = serviceName;
            }
            
            // Scroll to form
            const bookingSection = document.getElementById("booking");
            if (bookingSection) {
                window.scrollTo({
                    top: bookingSection.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        }
    });

    // Booking CTA links from Pricing packages
    document.addEventListener("click", (e) => {
        const packageBtn = e.target.closest(".book-package-btn");
        if (packageBtn) {
            e.preventDefault();
            const packageName = packageBtn.getAttribute("data-package");
            
            if (eventTypeSelect) {
                // Map packages to select options
                if (packageName.includes("Silver") || packageName.includes("Gold") || packageName.includes("Platinum")) {
                    eventTypeSelect.value = "Wedding Coverage";
                } else if (packageName.includes("Custom")) {
                    eventTypeSelect.value = "Other";
                }
            }
            
            // Populate textarea with package choice
            const clientMsg = document.getElementById("client_message");
            if (clientMsg && packageName) {
                clientMsg.value = `Hello! I am interested in booking your ${packageName}. Please check schedule availability and send pricing deliverables detailed document.`;
            }
            
            // Scroll to form
            const bookingSection = document.getElementById("booking");
            if (bookingSection) {
                window.scrollTo({
                    top: bookingSection.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        }
    });

    // ==========================================
    // 11. CAPTCHA GENERATOR & VALIDATION
    // ==========================================
    const captchaQuestion = document.getElementById("captchaQuestion");
    let num1 = 0;
    let num2 = 0;
    let captchaResult = 0;

    function generateCaptcha() {
        if (!captchaQuestion) return;
        num1 = Math.floor(Math.random() * 8) + 2; // 2 to 9
        num2 = Math.floor(Math.random() * 7) + 1; // 1 to 7
        captchaResult = num1 + num2;
        captchaQuestion.textContent = `${num1} + ${num2}`;
    }

    generateCaptcha();

    // ==========================================
    // 12. SECURE FORM SUBMISSION
    // ==========================================
    const successModal = document.getElementById("successModal");
    const successModalCloseBtn = document.getElementById("successModalCloseBtn");
    
    if (bookingForm) {
        bookingForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Honeypot Protection Check
            const honeypot = document.getElementById("honeypot_field").value;
            if (honeypot !== "") {
                console.warn("Spam detected - Honeypot field was filled.");
                // Silently drop spam submission
                bookingForm.reset();
                generateCaptcha();
                return;
            }
            
            // Captcha Verification
            const userCaptcha = parseInt(document.getElementById("captcha_input").value);
            if (userCaptcha !== captchaResult) {
                alert("Incorrect Spam Check sum. Please verify math sum and resubmit.");
                generateCaptcha();
                const captchaInput = document.getElementById("captcha_input");
                if (captchaInput) {
                    captchaInput.value = "";
                    captchaInput.focus();
                }
                return;
            }
            
            // Log for simulation
            const formData = new FormData(bookingForm);
            console.log("Booking Inquiry Submitted Successfully!", {
                name: formData.get("client_name"),
                phone: formData.get("client_phone"),
                email: formData.get("client_email"),
                event: formData.get("event_type"),
                date: formData.get("event_date"),
                location: formData.get("event_location"),
                vision: formData.get("client_message")
            });
            
            // Show Success Modal
            if (successModal) {
                successModal.classList.add("active");
                document.body.style.overflow = "hidden";
            }
            
            // Reset Form and generate fresh captcha
            bookingForm.reset();
            generateCaptcha();
        });
    }

    if (successModalCloseBtn && successModal) {
        const closeSuccess = () => {
            successModal.classList.remove("active");
            document.body.style.overflow = "";
        };
        successModalCloseBtn.addEventListener("click", closeSuccess);
        successModal.addEventListener("click", (e) => {
            if (e.target === successModal || e.target.classList.contains("modal-dialog")) {
                closeSuccess();
            }
        });
    }

    // ==========================================
    // 13. ADDITIONAL MODAL HANDLING (Terms, Privacy)
    // ==========================================
    const modalTriggers = document.querySelectorAll(".modal-trigger");
    const closeTriggers = document.querySelectorAll("[data-close-modal]");
    const modals = document.querySelectorAll(".modal");
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener("click", (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute("data-modal");
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                targetModal.classList.add("active");
                document.body.style.overflow = "hidden";
            }
        });
    });

    closeTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const modalId = trigger.getAttribute("data-close-modal");
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                targetModal.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    });

    // Close any modal on clicking background overlay
    modals.forEach(modal => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal || e.target.classList.contains("modal-dialog")) {
                modal.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    });

});
