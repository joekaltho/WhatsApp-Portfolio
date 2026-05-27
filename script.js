// ===============================
// Senior Dev Portfolio - Full script.js
// Includes hero typing, stats, skills, modals, featured projects, etc.
// ===============================

document.addEventListener('DOMContentLoaded', () => {
    // ---------- TYPING ANIMATION ----------
    const typedTextSpan = document.querySelector('.typed-text');
    const cursorSpan = document.querySelector('.cursor');
    if (typedTextSpan && cursorSpan) {
        const textArray = ['Full-Stack Architect', 'Creative Developer', 'Problem Solver', 'Founder @ KALTRIX', 'System Builder'];
        let textArrayIndex = 0, charIndex = 0, isDeleting = false;
        function type() {
            const currentText = textArray[textArrayIndex];
            if (isDeleting) {
                typedTextSpan.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedTextSpan.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, 1500);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textArrayIndex = (textArrayIndex + 1) % textArray.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 50 : 100);
            }
        }
        type();
    }

    // ---------- PROGRESS BAR ----------
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        if (progressBar) progressBar.style.width = progress + '%';
    });

    // ---------- NAVBAR ACTIVE LINK & MOBILE MENU ----------
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navLinks');

    function setActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', setActiveLink);
    setActiveLink();

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // ---------- BACK TO TOP ----------
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ---------- STATS COUNTER (if present) ----------
    const stats = document.querySelectorAll('.stat-number');
    const statsSection = document.getElementById('statsSection');
    if (statsSection && stats.length) {
        let counted = false;
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    stats.forEach(stat => {
                        const dataCount = stat.getAttribute('data-count');
                        const target = parseFloat(dataCount);
                        if (isNaN(target)) return;
                        const suffix = (dataCount || '').replace(/^[\d.]+/, '');
                        let current = 0;
                        const increment = target / 50;
                        const updateCount = () => {
                            if (current < target) {
                                current += increment;
                                stat.innerText = `${Math.ceil(current)}${suffix}`;
                                requestAnimationFrame(updateCount);
                            } else {
                                stat.innerText = `${target}${suffix}`;
                            }
                        };
                        updateCount();
                    });
                    counted = true;
                }
            });
        }, { threshold: 0.5 });
        countObserver.observe(statsSection);
    }

    // ---------- SKILL BARS ----------
    const skillBars = document.querySelectorAll('.skill-level');
    const skillsSection = document.getElementById('skills');
    if (skillsSection && skillBars.length) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillBars.forEach(bar => {
                        const width = bar.getAttribute('data-skill');
                        if (width) bar.style.width = width + '%';
                    });
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        skillObserver.observe(skillsSection);
    }

    // ---------- SCROLL REVEAL (extra) ----------
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.section-header, .about-content, .services-grid, .projects-grid, .process-steps, .testimonial-grid, .contact-container, .hero-content, .hero-image').forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // ---------- FEATURED PROJECTS (dynamic) ----------
    const featuredProjects = [
        { id: 1, title: "Shades Array - E-Commerce", desc: "Full-featured fashion e-commerce with cart, auth, admin panel.", tech: ["React", "Node.js", "MongoDB"], image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&auto=format", github: "https://github.com/joekaltho/Shades_array", demo: "#" },
        { id: 2, title: "DOSTA Admission Portal", desc: "Student registration, document upload, and fee management system.", tech: ["PHP", "MySQL", "Tailwind"], image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format", github: "https://github.com/joekaltho/DOSTA-schoolsite", demo: "#" },
        { id: 3, title: "Node.js Auth API", desc: "RESTful API with JWT, role-based access, MongoDB integration.", tech: ["Express", "JWT", "MongoDB"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format", github: "https://github.com/joekaltho/nodejs_project", demo: "#" }
    ];

    function renderFeaturedProjects() {
        const grid = document.getElementById('featuredProjectsGrid');
        if (!grid) return;
        grid.innerHTML = featuredProjects.map(proj => `
            <div class="project-card" data-project-id="${proj.id}">
                <div class="project-image"><img src="${proj.image}" alt="${proj.title}" loading="lazy"><div class="project-overlay"><button class="view-project" data-id="${proj.id}">Quick View</button></div></div>
                <div class="project-info"><span class="project-category">Featured</span><h3 class="project-title">${proj.title}</h3><p class="project-description">${proj.desc}</p><div class="project-tech">${proj.tech.map(t => `<span>${t}</span>`).join('')}</div><div class="project-links"><a href="${proj.github}" target="_blank"><i class="fab fa-github"></i> Code</a><a href="${proj.demo}" class="demo-link" target="_blank"><i class="fas fa-external-link-alt"></i> Demo</a></div></div>
            </div>
        `).join('');
        attachModalEvents();
    }

    function attachModalEvents() {
        document.querySelectorAll('.view-project').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.getAttribute('data-id'));
                const project = featuredProjects.find(p => p.id === id);
                if (project) openProjectModal(project);
                e.preventDefault();
            });
        });
    }

    function openProjectModal(project) {
        const modal = document.getElementById('projectModal');
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `<h2>${project.title}</h2><img src="${project.image}" alt="${project.title}" style="width:100%; border-radius: var(--radius-md); margin: 1rem 0;"><p>${project.desc}</p><div class="project-tech-detail"><strong>Tech:</strong> ${project.tech.join(', ')}</div><div style="margin-top:1.5rem; display:flex; gap:1rem;"><a href="${project.github}" target="_blank" class="btn btn-primary">GitHub</a><a href="${project.demo}" target="_blank" class="btn btn-outline">Live Demo</a></div>`;
        modal.classList.add('active');
    }

    // Modal close logic
    const modal = document.getElementById('projectModal');
    if (modal) {
        document.querySelector('.modal-close')?.addEventListener('click', () => modal.classList.remove('active'));
        window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
    }

    // Demo link placeholder
    document.addEventListener('click', (e) => {
        if (e.target.closest('.demo-link')) {
            e.preventDefault();
            alert('Live demo coming soon! Check GitHub for source code.');
        }
    });

    renderFeaturedProjects();

    // ---------- CONTACT FORM HANDLER ----------
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            if (name && email && subject && message) {
                formMessage.textContent = '✨ Message sent! I’ll get back to you soon.';
                formMessage.className = 'form-message success';
                contactForm.reset();
                setTimeout(() => formMessage.textContent = '', 4000);
            } else {
                formMessage.textContent = '❌ Please fill all fields.';
                formMessage.className = 'form-message error';
            }
        });
    }

    // ---------- NEWSLETTER ----------
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value) {
                alert(`📧 Thanks for subscribing, ${emailInput.value}!`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email.');
            }
        });
    }

    // ---------- DYNAMIC YEAR ----------
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // ---------- RESUME BUTTON (if exists) ----------
    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('📄 Resume preview: Joseph James Kaltho – Full-Stack Developer. Contact for detailed CV.');
        });
    }

    // Optional glass card effect
    const glassCards = document.querySelectorAll('.glass-card');
    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});