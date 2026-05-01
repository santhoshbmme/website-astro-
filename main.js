/**
 * Astro Sahasra - Multi-purpose Interaction Script
 * Handles Chat Box, Smooth Scroll & Navbar Active States
 */

// 1. Refresh & Scroll Handling Logic
// Ensure site always starts at the top (Home) on refresh
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

window.addEventListener('load', () => {
    // Force scroll to top on fresh load without hash
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }

    // Clear any hash/anchors from the URL on refresh if requested
    // but keep them if the user just navigated to an anchor
    // if (window.location.hash) { ... }

    // Set active tab based on current page
    const path = window.location.pathname;
    const isAboutPage = path.includes('about.html');

    document.querySelectorAll('.nav-link, .nav-pill-link').forEach(link => link.classList.remove('active'));

    if (isAboutPage) {
        const aboutLink = document.getElementById('aboutLink');
        if (aboutLink) aboutLink.classList.add('active');
    } else {
        // Try to find home link in either nav types
        const homeLink = document.querySelector('a[href="index.html#home"], a[href="#home"]');
        if (homeLink) homeLink.classList.add('active');
    }
});

// 2. Chat Box Logic
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const isDisplayed = chatWindow.style.display === 'flex';
    chatWindow.style.display = isDisplayed ? 'none' : 'flex';

    if (!isDisplayed) {
        chatWindow.style.opacity = '0';
        chatWindow.style.transform = 'translateY(10px) scale(0.95)';
        setTimeout(() => {
            chatWindow.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            chatWindow.style.opacity = '1';
            chatWindow.style.transform = 'translateY(0) scale(1)';
        }, 10);
    }
}

// 3. Navigation & Smooth Scrolling
document.querySelectorAll('a[href*="#"]:not([href="#"]):not([href="#0"])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const isExternal = href.includes('.html');
        const targetId = isExternal ? href.split('#')[1] : href.replace('#', '');

        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            e.preventDefault();
            // Smooth scroll to section
            const offset = 70; // Navbar height
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Update URL with anchor AFTER scrolling
            setTimeout(() => {
                history.pushState(null, null, isExternal ? href : `#${targetId}`);
            }, 800);

            // Handle active state
            document.querySelectorAll('.nav-link, .nav-pill-link').forEach(link => link.classList.remove('active'));
            document.querySelectorAll('.dropdown-item').forEach(link => link.classList.remove('active-sub'));

            if (this.classList.contains('dropdown-item')) {
                const parentNav = this.closest('.dropdown').querySelector('.nav-pill-link');
                if (parentNav) parentNav.classList.add('active');
                this.classList.add('active-sub');
            } else {
                this.classList.add('active');
            }
        }
    });
});

// 5. Reveal Animations
// 5. Professional Scroll Reveal System
const revealElements = document.querySelectorAll(".reveal-section, .reveal-item");
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => revealObserver.observe(el));

// 5.2. Services Section Center Expansion Trigger
const servicesSection = document.querySelector(".services-section");
if (servicesSection) {
    const serObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    servicesSection.classList.add("active");
                    serObserver.disconnect(); // animate once
                }
            });
        },
        { threshold: 0.4 }
    );
    serObserver.observe(servicesSection);
}

// 5.5. Legacy Fade Animations (for specific loose elements)
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.05 });

document.querySelectorAll('.animate-fade').forEach(el => {
    fadeObserver.observe(el);
});

// 6. Mobile & Dropdown Interaction Logic
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const currentDropdown = this.closest('.dropdown');

            // Toggle current and close others
            document.querySelectorAll('.dropdown').forEach(d => {
                if (d !== currentDropdown) d.classList.remove('active');
            });
            currentDropdown.classList.toggle('active');
        }
    });
});

// Close ALL dropdowns on click outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    }
});

// Auto-close on sub-item selection
document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    });
});

// 7. Language Switcher (Hamburger Menu) Logic
const langToggleBtn = document.getElementById('langToggleBtn');
const langDropdownPanel = document.getElementById('langDropdownPanel');

if (langToggleBtn && langDropdownPanel) {
    // Toggle the panel on click
    langToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdownPanel.classList.toggle('active');
    });

    // Close panel if clicked outside
    document.addEventListener('click', (e) => {
        if (!langToggleBtn.contains(e.target) && !langDropdownPanel.contains(e.target)) {
            langDropdownPanel.classList.remove('active');
        }
    });

    // Handle Language Selection
    window.changeLanguage = function (lang) {
        const langBoxes = document.querySelectorAll('.lang-box');

        // Update UI active state
        langBoxes.forEach(box => {
            const isMatch = box.getAttribute('onclick').includes(lang);
            if (isMatch) {
                box.classList.add('active-lang');
            } else {
                box.classList.remove('active-lang');
            }
        });

        console.log(`Global Language switched to: ${lang}`);

        // Close dropdown
        langDropdownPanel.classList.remove('active');

        // Future: Trigger content update logic here
    };
}

// 8. Typewriter Effect for Services Intro
const typeWriterElements = document.querySelectorAll('#services-intro-text');
const typeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.innerText;
            el.innerText = '';
            el.style.opacity = '1';

            let i = 0;
            const speed = 25; // Slightly faster for multi-line

            function type() {
                if (i < text.length) {
                    el.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }

            type();
            typeObserver.unobserve(el);
        }
    });
}, { threshold: 0.2 });

typeWriterElements.forEach(el => typeObserver.observe(el));

// 9. Dynamic Navbar Visibility (Hide on Scroll Down, Show on Scroll Up)
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');
const scrollThreshold = 5;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Logic to handle show/hide
    if (Math.abs(lastScrollTop - scrollTop) <= scrollThreshold) return;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll Down - Hide
        navbar.classList.add('nav-hidden');
    } else {
        // Scroll Up - Show
        navbar.classList.remove('nav-hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, { passive: true });

// 10. Floating Scroll Animations
const floatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            floatObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-float-up').forEach(el => floatObserver.observe(el));

// 11. Scroll-Stop Focus Moment
const focusSection = document.getElementById('guide');
let focusTriggered = false;

if (focusSection) {
    const focusObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !focusTriggered) {
                document.body.classList.add('body-dimmed');
                entry.target.scrollIntoView({ behavior: 'smooth', block: 'center' });

                setTimeout(() => {
                    document.body.classList.remove('body-dimmed');
                }, 2000);

                focusTriggered = true;
                focusObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    focusObserver.observe(focusSection);
}

// 13. Resource Card Click Interaction
document.querySelectorAll('.resource-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't trigger if a nested link was clicked
        if (e.target.closest('.read-more-link')) return;

        const url = card.dataset.url;
        if (!url) return;

        // Visual feedback
        card.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        card.style.transform = 'scale(0.96)';
        card.style.opacity = '0.7';

        setTimeout(() => {
            window.location.href = url;
        }, 250);
    });
});

// 12. Interactive 3D Earth (Three.js Hero)
(function () {
    const canvas = document.getElementById('earth-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 2.5; // Slightly closer for impact

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Earth Sphere
    const geometry = new THREE.SphereGeometry(1, 128, 128); // Higher detail
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthmap1k.jpg');

    // Create bump map for realism
    const bump = textureLoader.load('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthbump1k.jpg');
    const spec = textureLoader.load('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthspec1k.jpg');

    const material = new THREE.MeshPhongMaterial({
        map: texture,
        bumpMap: bump,
        bumpScale: 0.05,
        specularMap: spec,
        specular: new THREE.Color('grey'),
        shininess: 10
    });

    const earth = new THREE.Mesh(geometry, material);
    scene.add(earth);

    // Clouds Layer (Optional but good)
    const cloudGeom = new THREE.SphereGeometry(1.01, 128, 128);
    const cloudTex = textureLoader.load('https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthcloudmap.jpg');
    const cloudMat = new THREE.MeshPhongMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.4
    });
    const clouds = new THREE.Mesh(cloudGeom, cloudMat);
    scene.add(clouds);

    // Lighting
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const fillLight = new THREE.AmbientLight(0x222222); // Dim ambient
    scene.add(fillLight);

    // Interaction Logic
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    document.addEventListener('mousemove', e => {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        // Calculate normalized cursor position (-1 to 1)
        mouseX = (e.clientX - centerX) / centerX;
        mouseY = (e.clientY - centerY) / centerY;
    });

    function animate() {
        requestAnimationFrame(animate);

        // Smooth transition to target rotations
        targetRotationY += 0.001; // Constant rotation

        // Update Earth rotations with cursor influence
        earth.rotation.y += (targetRotationY + mouseX * 0.05 - earth.rotation.y) * 0.1;
        earth.rotation.x += (mouseY * 0.05 - earth.rotation.x) * 0.1;

        if (clouds) {
            clouds.rotation.y += 0.0012; // Clouds rotate slightly faster
            clouds.rotation.x = earth.rotation.x;
        }

        renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    console.log("Astro Sahasra 3D Earth Engine: Active.");
})();

// --- Premium STORYTELLER Engine ---
if (typeof lenis === 'undefined' && typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

// Cinematic Card Transitions
gsap.registerPlugin(ScrollTrigger);

const hStorySection = document.querySelector('.hera-scroll-section');
const hStoryCards = document.querySelectorAll('.story-card');

if (hStorySection && hStoryCards.length > 0) {
    ScrollTrigger.create({
        trigger: hStorySection,
        start: 'top top',
        end: '+=' + (hStoryCards.length * 100) + '%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
            const progress = self.progress;
            const step = Math.floor(progress * hStoryCards.length);
            const clampedStep = Math.min(step, hStoryCards.length - 1);
            
            hStoryCards.forEach((card, index) => {
                if (index === clampedStep) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });
        }
    });
}
