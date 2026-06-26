document.addEventListener('DOMContentLoaded', () => {

    /* ══════════════════════════════════════════════
       ARTWORK DATA
       ══════════════════════════════════════════════ */
    const artworks = [
        {
            id: 'art-1',
            title: 'Rainy Reflections',
            category: 'cityscapes',
            medium: 'Oil on Canvas',
            width: 72,
            height: 60,
            year: 2023,
            img: 'images/martino-pietropoli-VSo5d9wlT7s-unsplash.jpg',
            description: 'Captured in the heart of urban autumn, this piece explores the reflective textures of rain-slicked asphalt under city streetlamps.'
        },
        {
            id: 'art-2',
            title: 'Fragments of Identity',
            category: 'portraits',
            medium: 'Oil on Canvas',
            width: 60,
            height: 48,
            year: 2024,
            img: 'images/adrianna-geo-1rBg5YSi00c-unsplash.jpg',
            description: 'A striking portrait utilizing abstract geometric overlays to represent the fractured nature of memory and personal history.'
        },
        {
            id: 'art-3',
            title: 'Neon Nocturne',
            category: 'cityscapes',
            medium: 'Oil on Canvas',
            width: 60,
            height: 72,
            year: 2023,
            img: 'images/josh-liu-Tjio9DgtIls-unsplash.jpg',
            description: 'An atmospheric representation of city lights glistening through dense mist, blurring the line between physical structures and pure light.'
        },
        {
            id: 'art-4',
            title: 'Silent Gaze',
            category: 'portraits',
            medium: 'Oil on Canvas',
            width: 48,
            height: 36,
            year: 2024,
            img: 'images/europeana-TjegK_z-0j8-unsplash.jpg',
            description: 'A study of solitude and introspective stillness, focusing on detail in the subjects eyes against a deep, textured background.'
        },
        {
            id: 'art-5',
            title: 'Amber Horizons',
            category: 'abstractions',
            medium: 'Oil on Canvas',
            width: 50,
            height: 50,
            year: 2023,
            img: 'images/klaudia-piaskowska-g55bG1O5Lf0-unsplash.jpg',
            description: 'Warm earth tones collide with metallic leafing to depict an abstract horizon where sky, earth, and light merge.'
        },
        {
            id: 'art-6',
            title: 'Dissolving Light',
            category: 'abstractions',
            medium: 'Oil on Canvas',
            width: 60,
            height: 48,
            year: 2022,
            img: 'images/praewthida-k-vJejbjXEOxU-unsplash.jpg',
            description: 'Delicate washes of pastel pigments blend and evaporate across the canvas, suggesting early dawn fading into direct sunlight.'
        },
        {
            id: 'art-7',
            title: 'Echoes of Elegance',
            category: 'portraits',
            medium: 'Oil on Canvas',
            width: 80,
            height: 54,
            year: 2023,
            img: 'images/europeana-VsnDYMWollM-unsplash.jpg',
            description: 'A monumental portrait blending classical brushwork with contemporary splashes of color, creating a dialogue across epochs.'
        },
        {
            id: 'art-8',
            title: 'Metropolitan Dusk',
            category: 'cityscapes',
            medium: 'Oil on Canvas',
            width: 48,
            height: 64,
            year: 2024,
            img: 'images/zalfa-imani-1xp5VxvyKL0-unsplash.jpg',
            description: 'Rich indigos and twilight blues frame the architectural canyons of a modern metropolis at the exact moment of sunset.'
        },
        {
            id: 'art-9',
            title: 'The Studio Sanctuary',
            category: 'interiors',
            medium: 'Oil on Canvas',
            width: 54,
            height: 72,
            year: 2023,
            img: 'images/andrew-neel-acowe0pCVBg-unsplash.jpg',
            description: 'An intimate look inside a light-filled painting studio, capturing the peaceful tools of creation in repose.'
        },
        {
            id: 'art-10',
            title: 'Quiet Contemplation',
            category: 'interiors',
            medium: 'Oil on Canvas',
            width: 64,
            height: 48,
            year: 2024,
            img: 'images/juliette-contin-aETBbsCWBpo-unsplash.jpg',
            description: 'Soft lighting highlights a solitary chair in an empty room, creating a visual poem about memory, space, and emptiness.'
        },
        {
            id: 'art-11',
            title: 'Exhibition of Shadows',
            category: 'interiors',
            medium: 'Oil on Canvas',
            width: 60,
            height: 48,
            year: 2024,
            img: 'images/zgc1993-Fk9RSVdJ6Q8-unsplash.jpg',
            description: 'A dark gallery space illuminated by stark spotlights, accentuating the shadows cast by architectural structures.'
        },
        {
            id: 'art-12',
            title: 'Radiant Horizons',
            category: 'misc',
            medium: 'Oil on Canvas',
            width: 45,
            height: 30,
            year: 2024,
            img: 'images/min3.jpg',
            description: 'A sunrise over rolling hills with vibrant warm colors, capturing the serene glow of early morning.'
        },
        {
            id: 'art-13',
            title: 'Serene Lake',
            category: 'misc',
            medium: 'Oil on Canvas',
            width: 50,
            height: 35,
            year: 2024,
            img: 'images/mine2.jpg',
            description: 'A tranquil lake reflecting surrounding trees, rendered in subtle pastel tones.'
        },
        {
            id: 'art-14',
            title: 'Mineimage',
            category: 'misc',
            medium: 'Oil on Canvas',
            width: 40,
            height: 40,
            year: 2024,
            img: 'images/mineimage.jpg',
            description: 'Abstract composition showcasing layered textures and muted color palette.'
        }
    ];

    /* ══════════════════════════════════════════════
       PRELOADER HANDLER
       ══════════════════════════════════════════════ */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 600); // Allow fade out after visual fill
        });
    }

    /* ══════════════════════════════════════════════
       STICKY NAVBAR & ACTIVE NAV HIGHLIGHT (SCROLL SPY)
       ══════════════════════════════════════════════ */
    const header = document.getElementById('siteHeader');
    const sections = document.querySelectorAll('section, main, .about-section, .contact-section');
    const navLinks = document.querySelectorAll('.main-nav a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger active state in mid-viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const linkSection = link.getAttribute('data-section');
                    if (linkSection === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        if (section.getAttribute('id')) {
            sectionObserver.observe(section);
        }
    });

    /* ══════════════════════════════════════════════
       SMOOTH NAVIGATION LINK SCROLLING
       ══════════════════════════════════════════════ */
    document.querySelectorAll('.main-nav a, .footer-nav a, .mobile-nav-overlay a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    /* ══════════════════════════════════════════════
       MOBILE MENU (HAMBURGER)
       ══════════════════════════════════════════════ */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavClose = document.getElementById('mobileNavClose');

    function openMobileMenu() {
        hamburgerBtn.classList.add('open');
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeMobileMenu() {
        hamburgerBtn.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = ''; // Unlock scrolling
    }

    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu on overlay link click
    document.querySelectorAll('.mobile-nav-overlay a').forEach(a => {
        a.addEventListener('click', closeMobileMenu);
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    /* ══════════════════════════════════════════════
       GALLERY FILTER & GRID LIST TOGGLES
       ══════════════════════════════════════════════ */
    const artworkGrid = document.getElementById('artworkGrid');
    const filterTabs = document.getElementById('filterTabs');
    let activeFilter = 'all';

    if (filterTabs && artworkGrid) {
        filterTabs.addEventListener('click', e => {
            const tab = e.target.closest('.filter-tab');
            if (!tab) return;

            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            activeFilter = tab.dataset.filter;

            // Fade grid items out
            const cards = Array.from(artworkGrid.querySelectorAll('.artwork-card'));
            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
            });

            setTimeout(() => {
                cards.forEach(card => {
                    const matches = activeFilter === 'all' || card.dataset.category === activeFilter;
                    if (matches) {
                        card.classList.remove('hidden');
                        // Fade back in
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                });
            }, 300);
        });
    }

    // Layout view toggles (Grid / List)
    const viewToggles = document.querySelectorAll('.view-toggle-btn');
    if (viewToggles.length > 0 && artworkGrid) {
        viewToggles.forEach(btn => {
            btn.addEventListener('click', () => {
                viewToggles.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const layout = btn.dataset.layout;
                if (layout === 'list') {
                    artworkGrid.classList.add('list-view');
                } else {
                    artworkGrid.classList.remove('list-view');
                }
            });
        });
    }

    /* ══════════════════════════════════════════════
       INTERACTIVE VIEWER
       ══════════════════════════════════════════════ */
    const viewerBox = document.getElementById('viewerDisplayBox');
    const viewerImg = document.getElementById('activeViewerImg');
    const roomArtwork = document.getElementById('roomArtwork');
    const activeTitle = document.getElementById('activeTitle');
    const activeMeta = document.getElementById('activeMeta');
    const activeDescription = document.getElementById('activeDescription');
    const detailViewImg = document.getElementById('detailViewImg');
    const detailImageArea = document.getElementById('detailImageArea');
    const thumbContainer = document.getElementById('viewerThumbs');
    const viewerPrev = document.getElementById('viewerPrev');
    const viewerNext = document.getElementById('viewerNext');

    let currentArtIndex = 0;
    let currentViewMode = 'main';

    const viewDescriptions = {
        main: 'A direct, unobstructed view of the canvas — colour, composition, and surface presence exactly as encountered in the gallery.',
        room: 'Architectural context preview — the painting at true scale within a contemporary museum interior.',
        size: 'Proportional scale reference against a six-foot human silhouette, illustrating the monumental physical presence of the work.',
        info: 'Large-scale photorealistic oil painting. Each work is an original creation that explores memory, emotion, and the layered complexity of the visible world. Available for acquisition.'
    };

    function setRoomArtwork(img, wIn, hIn) {
        if (!roomArtwork) return;
        roomArtwork.src = img;
        const aspect = wIn / hIn;
        if (aspect >= 1.2) {
            roomArtwork.style.width = '80%';
            roomArtwork.style.height = 'auto';
        } else if (aspect >= 0.9) {
            roomArtwork.style.width = 'auto';
            roomArtwork.style.height = '76%';
        } else {
            roomArtwork.style.width = 'auto';
            roomArtwork.style.height = '86%';
        }
        roomArtwork.style.animation = 'none';
        void roomArtwork.offsetWidth;
        roomArtwork.style.animation = '';
    }

    function switchViewState(mode, tab) {
        if (!viewerBox) return;
        document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
        if (tab) tab.classList.add('active');

        viewerBox.className = 'viewer-display-box';
        currentViewMode = mode;

        if (mode !== 'main') {
            viewerBox.classList.add('state-' + mode);
        }

        const currentArt = artworks[currentArtIndex];
        if (mode === 'room') {
            setRoomArtwork(currentArt.img, currentArt.width, currentArt.height);
        }

        if (detailImageArea) {
            detailImageArea.style.display = (mode === 'main') ? '' : 'none';
        }

        if (activeDescription) {
            activeDescription.textContent = currentArt.description || viewDescriptions[mode] || '';
            if (mode === 'info') {
                activeDescription.textContent = `${currentArt.description} ${viewDescriptions.info}`;
            }
        }
    }

    function buildThumbnails(img) {
        if (!thumbContainer) return;
        const currentArt = artworks[currentArtIndex];
        // Fetch up to 4 artworks matching the category, placing current first
        const categoryMatches = artworks.filter(x => x.category === currentArt.category && x.id !== currentArt.id);
        const randoms = artworks.filter(x => x.category !== currentArt.category);
        const allFiltered = [currentArt, ...categoryMatches, ...randoms].slice(0, 4);

        thumbContainer.innerHTML = '';
        allFiltered.forEach((art, i) => {
            const div = document.createElement('div');
            div.className = 'viewer-thumb' + (i === 0 ? ' active' : '');
            div.dataset.thumbImg = art.img;
            const imgEl = document.createElement('img');
            imgEl.src = art.img;
            imgEl.alt = art.title;
            imgEl.draggable = false;
            imgEl.loading = "lazy";
            div.appendChild(imgEl);
            thumbContainer.appendChild(div);
        });
    }

    function loadArtwork(index) {
        currentArtIndex = index;
        const art = artworks[index];
        if (!art) return;

        if (viewerImg) {
            viewerImg.style.opacity = '0';
            viewerImg.style.transform = 'scale(0.97)';
        }

        setTimeout(() => {
            if (viewerImg) {
                viewerImg.src = art.img;
                viewerImg.style.opacity = '1';
                viewerImg.style.transform = 'scale(1)';
            }
            if (detailViewImg) detailViewImg.src = art.img;
            if (activeTitle) activeTitle.textContent = art.title;
            if (activeMeta) {
                activeMeta.innerHTML = `${art.medium}<br>${art.width} × ${art.height} in | ${Math.round(art.width * 2.54)} × ${Math.round(art.height * 2.54)} cm | ${art.year}`;
            }
        }, 200);

        buildThumbnails(art.img);

        const mainTab = document.querySelector('.view-tab[data-view="main"]');
        switchViewState('main', mainTab);
    }

    function navigateViewer(dir) {
        let idx = (currentArtIndex + dir + artworks.length) % artworks.length;
        loadArtwork(idx);
    }

    if (viewerPrev) viewerPrev.addEventListener('click', () => navigateViewer(-1));
    if (viewerNext) viewerNext.addEventListener('click', () => navigateViewer(1));

    document.querySelectorAll('.view-tab').forEach(tab => {
        tab.addEventListener('click', () => switchViewState(tab.dataset.view, tab));
    });

    if (thumbContainer) {
        thumbContainer.addEventListener('click', e => {
            const thumb = e.target.closest('.viewer-thumb');
            if (!thumb) return;
            document.querySelectorAll('.viewer-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            if (detailViewImg) detailViewImg.src = thumb.dataset.thumbImg;
        });
    }

    /* ── Hook card clicks in grid to open in interactive viewer or lightbox ── */
    const cards = document.querySelectorAll('.artwork-card');
    cards.forEach((card, idx) => {
        card.addEventListener('click', () => {
            const artId = card.dataset.artId;
            const index = artworks.findIndex(x => x.id === artId);
            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    /* ══════════════════════════════════════════════
       LIGHTBOX / MODAL PREVIEW
       ══════════════════════════════════════════════ */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxMeta = document.getElementById('lightboxMeta');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let activeLightboxIndex = 0;

    function openLightbox(index) {
        if (!lightbox) return;
        activeLightboxIndex = index;
        updateLightboxContent();
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function updateLightboxContent() {
        const art = artworks[activeLightboxIndex];
        if (!art) return;

        if (lightboxImg) {
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.src = art.img;
                lightboxImg.style.opacity = '1';
            }, 150);
        }

        if (lightboxTitle) lightboxTitle.textContent = art.title;
        if (lightboxMeta) {
            lightboxMeta.innerHTML = `${art.medium}<br>${art.width} × ${art.height} in | ${Math.round(art.width * 2.54)} × ${Math.round(art.height * 2.54)} cm | ${art.year}`;
        }
        if (lightboxDesc) lightboxDesc.textContent = art.description;
    }

    function navigateLightbox(dir) {
        // We only cycle through the currently filtered artworks in list, or all
        const visibleCards = Array.from(document.querySelectorAll('.artwork-card:not(.hidden)'));
        if (visibleCards.length === 0) return;
        
        let currentCardIndex = visibleCards.findIndex(c => c.dataset.artId === artworks[activeLightboxIndex].id);
        if (currentCardIndex === -1) currentCardIndex = 0;

        let nextCardIndex = (currentCardIndex + dir + visibleCards.length) % visibleCards.length;
        const nextCardId = visibleCards[nextCardIndex].dataset.artId;
        
        const nextGlobalIdx = artworks.findIndex(x => x.id === nextCardId);
        if (nextGlobalIdx !== -1) {
            activeLightboxIndex = nextGlobalIdx;
            updateLightboxContent();
        }
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard handlers
    document.addEventListener('keydown', e => {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    /* ══════════════════════════════════════════════
       SCROLL REVEAL ANIMATIONS
       ══════════════════════════════════════════════ */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly inside the page
        threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                revealObserver.unobserve(entry.target); // Reveal only once
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ══════════════════════════════════════════════
       BACK TO TOP BUTTON
       ══════════════════════════════════════════════ */
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (backToTopBtn) {
            if (window.scrollY > 600) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ══════════════════════════════════════════════
       FORM VALIDATION & SUCCESS DIALOG POPUPS
       ══════════════════════════════════════════════ */
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const successModal = document.getElementById('successModal');
    const successClose = document.getElementById('successClose');
    const successTitle = document.getElementById('successTitle');
    const successDesc = document.getElementById('successDesc');

    function openSuccessModal(title, description) {
        if (!successModal) return;
        successTitle.textContent = title;
        successDesc.textContent = description;
        successModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeSuccessModal() {
        if (!successModal) return;
        successModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (successClose) {
        successClose.addEventListener('click', closeSuccessModal);
    }
    if (successModal) {
        successModal.addEventListener('click', e => {
            if (e.target === successModal) closeSuccessModal();
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function handleInputValidation(input, isValid) {
        if (isValid) {
            input.classList.remove('invalid');
        } else {
            input.classList.add('invalid');
        }
    }

    // Contact Form handling
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
            // Real-time check on blur
            input.addEventListener('blur', () => {
                if (input.type === 'email') {
                    handleInputValidation(input, validateEmail(input.value.trim()));
                } else {
                    handleInputValidation(input, input.value.trim() !== '');
                }
            });

            // Remove invalid class on typing
            input.addEventListener('input', () => {
                input.classList.remove('invalid');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            inputs.forEach(input => {
                let valid = true;
                if (input.type === 'email') {
                    valid = validateEmail(input.value.trim());
                } else {
                    valid = input.value.trim() !== '';
                }
                handleInputValidation(input, valid);
                if (!valid) isFormValid = false;
            });

            if (isFormValid) {
                // Collect values for demonstration or server submission
                const name = contactForm.querySelector('#contactName').value.trim();
                contactForm.reset();
                openSuccessModal(
                    'Inquiry Received',
                    `Thank you, ${name}. Your message has been sent to the curator of Lumen Studio. We will contact you within 24 hours.`
                );
            }
        });
    }

    // Newsletter Form handling
    if (newsletterForm) {
        const emailInput = newsletterForm.querySelector('.newsletter-input');

        emailInput.addEventListener('input', () => {
            emailInput.classList.remove('invalid');
        });

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value.trim();
            const valid = validateEmail(email);

            handleInputValidation(emailInput, valid);

            if (valid) {
                newsletterForm.reset();
                openSuccessModal(
                    'Subscription Confirmed',
                    'Welcome to Lumen Studio. You have been successfully subscribed to our curated newsletters.'
                );
            }
        });
    }

    /* ══════════════════════════════════════════════
       CLONE TRACK FOR REFLECTIONS & HOVER PAUSE
       ══════════════════════════════════════════════ */
    const track = document.getElementById('museumTrack');
    const reflections = document.getElementById('floorReflections');
    if (track && reflections) {
        reflections.innerHTML = track.innerHTML;
    }

// Autoplay pause only when hovering over the carousel track
    if (track && reflections) {
        track.addEventListener('mouseenter', () => {
            track.style.animationPlayState = 'paused';
            reflections.style.animationPlayState = 'paused';
        });
        track.addEventListener('mouseleave', () => {
            track.style.animationPlayState = 'running';
            reflections.style.animationPlayState = 'running';
        });
    }

    /* ══════════════════════════════════════════════
       COPYRIGHT TOAST PROTECTION
       ══════════════════════════════════════════════ */
    const toast = document.getElementById('copyright-toast');
    let toastTimer;
    document.querySelectorAll('.protected-artwork-zone').forEach(zone => {
        zone.addEventListener('contextmenu', e => {
            e.preventDefault();
            if (toast) {
                toast.classList.add('show');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', e => e.preventDefault());
    });

    /* ══════════════════════════════════════════════
       LAZY LOADING FOR STAMPED IMAGES
       ══════════════════════════════════════════════ */
    if ('loading' in HTMLImageElement.prototype) {
        document.querySelectorAll('img').forEach(img => {
            // Native lazy loading
            if (!img.classList.contains('visitor') && !img.closest('.site-header') && !img.closest('.preloader')) {
                img.loading = 'lazy';
            }
        });
    }

    /* ══════════════════════════════════════════════
       INITIALIZE CORE COMPONENT STATES
       ══════════════════════════════════════════════ */
    loadArtwork(0); // Load first artwork in interactive viewer on boot
});
