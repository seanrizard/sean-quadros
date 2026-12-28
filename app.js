document.addEventListener('DOMContentLoaded', () => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // 0. Accessible Mobile Menu Toggle
    const menuToggleBtn = document.getElementById('mobileMenuBtn') || document.querySelector('.menu-btn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuToggleBtn && mobileMenu) {
        const closeMobileMenu = (restoreFocus = false) => {
            mobileMenu.hidden = true;
            menuToggleBtn.setAttribute('aria-expanded', 'false');
            menuToggleBtn.setAttribute('aria-label', 'Abrir menu de navegação');
            if (restoreFocus) menuToggleBtn.focus();
        };

        menuToggleBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.hidden;
            if (isOpen) {
                closeMobileMenu(false);
            } else {
                mobileMenu.hidden = false;
                menuToggleBtn.setAttribute('aria-expanded', 'true');
                menuToggleBtn.setAttribute('aria-label', 'Fechar menu de navegação');
                const firstLink = mobileMenu.querySelector('a, button');
                if (firstLink) firstLink.focus();
            }
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => closeMobileMenu(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.hidden) {
                closeMobileMenu(true);
            }
        });

        document.addEventListener('click', (e) => {
            if (!mobileMenu.hidden && !mobileMenu.contains(e.target) && !menuToggleBtn.contains(e.target)) {
                closeMobileMenu(false);
            }
        });
    }

    // 1. Simulated System Uptime Clock in Header
    const statusTimeEl = document.getElementById('statusTime');
    const startTime = Date.now();
    
    function updateClock() {
        if (!statusTimeEl) return;
        const elapsed = Date.now() - startTime;
        const seconds = Math.floor((elapsed / 1000) % 60);
        const minutes = Math.floor((elapsed / (1000 * 60)) % 60);
        const hours = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
        
        const pad = (n) => String(n).padStart(2, '0');
        statusTimeEl.textContent = `SYSTEM: ACTIVE [${pad(hours)}:${pad(minutes)}:${pad(seconds)}]`;
    }
    
    setInterval(updateClock, 1000);
    updateClock();

    // 2. Dynamic "CPU Load / Data Stream" simulation
    const cpuLoadEl = document.getElementById('cpuLoad');
    
    function updateCpuLoad() {
        if (!cpuLoadEl) return;
        const base = 0.85;
        const drift = Math.random() * 0.95;
        const load = (base + drift).toFixed(2);
        cpuLoadEl.textContent = load;
    }
    
    setInterval(updateCpuLoad, 3500);
    updateCpuLoad();

    // 3. NEXUS GROWTH ENGINE (Titanium Monochrome & Emerald Vector Engine)
    (() => {
        const canvas = document.getElementById('nexusCanvas') || document.getElementById('obsidianNodes');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const pauseBtn = document.getElementById('nexusPauseBtn');

        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resizeCanvas() {
            if (!canvas.parentElement) return;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.parentElement.clientWidth;
            height = canvas.parentElement.clientHeight;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();
        window.addEventListener('resize', () => {
            resizeCanvas();
            if (!isRunning) drawFrame();
        });

        const pointer = {
            x: width / 2,
            y: height / 2,
            targetX: width / 2,
            targetY: height / 2,
        };

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.targetX = e.clientX - rect.left;
            pointer.targetY = e.clientY - rect.top;
        });

        canvas.addEventListener('mouseleave', () => {
            pointer.targetX = width / 2;
            pointer.targetY = height / 2;
        });

        // Titanium Monochrome & Emerald Data nodes
        const nodes = [
            { label: 'RevOps Engine', val: '+180% Adoption', angle: 0, dist: 130, color: '#E2E8F0' },
            { label: 'Core Vitals', val: '98/100 PSI', angle: (Math.PI * 2) / 5 * 1, dist: 155, color: '#00FF9D' },
            { label: 'B2B Pipeline', val: '2x Records', angle: (Math.PI * 2) / 5 * 2, dist: 140, color: '#FFFFFF' },
            { label: 'Meta Performance', val: '100% Sold Out', angle: (Math.PI * 2) / 5 * 3, dist: 165, color: '#00FF9D' },
            { label: 'Data Architecture', val: 'Dynamic Stack', angle: (Math.PI * 2) / 5 * 4, dist: 135, color: '#CBD5E1' }
        ];

        // Data Pulses
        const pulses = [];
        for (let i = 0; i < 12; i++) {
            pulses.push({
                progress: Math.random(),
                speed: 0.003 + Math.random() * 0.005,
                sourceNodeIdx: Math.floor(Math.random() * nodes.length),
                targetNodeIdx: (Math.floor(Math.random() * (nodes.length - 1)) + 1) % nodes.length
            });
        }

        let rotationAngle = 0;
        let rafId = null;
        let userPaused = reducedMotionQuery.matches;
        let isVisible = true;
        let isRunning = false;

        function drawFrame(advance = false) {
            ctx.clearRect(0, 0, width, height);

            if (advance) {
                pointer.x += (pointer.targetX - pointer.x) * 0.05;
                pointer.y += (pointer.targetY - pointer.y) * 0.05;
                rotationAngle += 0.003;
            }

            const cx = width / 2;
            const cy = height / 2;

            ctx.save();
            ctx.translate(cx, cy);

            const outerR = Math.min(width, height) * 0.38;

            // Concentric HUD Rings (Platinum Titanium)
            ctx.beginPath();
            ctx.arc(0, 0, outerR, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, outerR * 0.75, 0, Math.PI * 2);
            ctx.setLineDash([4, 12]);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.beginPath();
            ctx.arc(0, 0, outerR * 0.35, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Rotating HUD Ticks
            ctx.save();
            ctx.rotate(rotationAngle * 0.5);
            for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
                const x1 = Math.cos(a) * (outerR - 6);
                const y1 = Math.sin(a) * (outerR - 6);
                const x2 = Math.cos(a) * outerR;
                const y2 = Math.sin(a) * outerR;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            ctx.restore();

            const calculatedNodePositions = nodes.map((node, i) => {
                const currentAngle = node.angle + rotationAngle * (i % 2 === 0 ? 1 : -0.6);
                const nx = Math.cos(currentAngle) * (outerR * 0.65);
                const ny = Math.sin(currentAngle) * (outerR * 0.65);
                return { x: nx, y: ny, ...node };
            });

            // Vector Beams
            calculatedNodePositions.forEach(node => {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(node.x, node.y);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
                ctx.lineWidth = 1;
                ctx.stroke();
            });

            // Bezier Curves
            for (let i = 0; i < calculatedNodePositions.length; i++) {
                const nextIdx = (i + 1) % calculatedNodePositions.length;
                const n1 = calculatedNodePositions[i];
                const n2 = calculatedNodePositions[nextIdx];

                ctx.beginPath();
                ctx.moveTo(n1.x, n1.y);
                ctx.quadraticCurveTo(0, 0, n2.x, n2.y);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }

            // Data Pulses
            pulses.forEach(pulse => {
                if (advance) {
                    pulse.progress += pulse.speed;
                    if (pulse.progress >= 1) pulse.progress = 0;
                }

                const n1 = calculatedNodePositions[pulse.sourceNodeIdx];
                const n2 = calculatedNodePositions[pulse.targetNodeIdx];

                const t = pulse.progress;
                const px = (1 - t) * (1 - t) * n1.x + 2 * (1 - t) * t * 0 + t * t * n2.x;
                const py = (1 - t) * (1 - t) * n1.y + 2 * (1 - t) * t * 0 + t * t * n2.y;

                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = '#00FF9D';
                ctx.fill();
            });

            // Central Core (Monochrome Specular Sphere)
            const coreGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 45);
            coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
            coreGlow.addColorStop(0.5, 'rgba(255, 255, 255, 0.15)');
            coreGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');

            ctx.beginPath();
            ctx.arc(0, 0, 45, 0, Math.PI * 2);
            ctx.fillStyle = coreGlow;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();

            // Nodes & Labels
            calculatedNodePositions.forEach(node => {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
                ctx.fillStyle = node.color;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(node.x, node.y, 9, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.lineWidth = 1;
                ctx.stroke();

                ctx.font = '10px "JetBrains Mono", monospace';
                ctx.fillStyle = '#FFFFFF';
                ctx.fillText(node.label.toUpperCase(), node.x + 14, node.y - 4);

                ctx.font = '9px "JetBrains Mono", monospace';
                ctx.fillStyle = node.color;
                ctx.fillText(node.val, node.x + 14, node.y + 8);
            });

            ctx.restore();
        }

        function animate() {
            if (!isRunning) return;
            drawFrame(true);
            rafId = requestAnimationFrame(animate);
        }

        function syncPlayback() {
            const shouldRun = !userPaused && isVisible && !document.hidden;
            if (shouldRun && !isRunning) {
                isRunning = true;
                rafId = requestAnimationFrame(animate);
            } else if (!shouldRun && isRunning) {
                isRunning = false;
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
            if (pauseBtn) {
                pauseBtn.textContent = userPaused ? 'RETOMAR ANIMAÇÃO' : 'PAUSAR ANIMAÇÃO';
            }
        }

        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => {
                userPaused = !userPaused;
                syncPlayback();
            });
        }

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
                syncPlayback();
            }, { threshold: 0.05 });
            observer.observe(canvas);
        }

        document.addEventListener('visibilitychange', syncPlayback);
        reducedMotionQuery.addEventListener('change', (e) => {
            userPaused = e.matches;
            syncPlayback();
        });

        drawFrame(false);
        syncPlayback();
    })();

    // 4. Audit CTA WhatsApp Redirection & Google Sheets Integration
    const auditForm = document.getElementById('auditForm');
    const auditEmail = document.getElementById('auditEmail');
    const auditStatus = document.getElementById('auditStatus');
    const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyjO4lpTS5uA-smXUTWzm2NKlHE-FepiSBXGpj3kJcCbXjuCmqlpeM9qegUk1RlDwFD-w/exec';

    if (auditForm && auditEmail) {
        const setFeedback = (msg, isError = false) => {
            if (!auditStatus) return;
            auditStatus.textContent = msg;
            auditStatus.classList.toggle('text-rose-400', isError);
            auditStatus.classList.toggle('text-emerald-400', !isError);
            auditEmail.setAttribute('aria-invalid', isError ? 'true' : 'false');
        };

        auditEmail.addEventListener('input', () => {
            if (auditEmail.getAttribute('aria-invalid') === 'true') {
                setFeedback('', false);
            }
        });

        auditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = auditEmail.value.trim();

            if (!email || !auditEmail.checkValidity()) {
                setFeedback('Por favor, insira um e-mail comercial válido para iniciarmos a auditoria técnica.', true);
                auditEmail.focus();
                return;
            }

            if (GOOGLE_SHEETS_WEBAPP_URL) {
                fetch(`${GOOGLE_SHEETS_WEBAPP_URL}?email=${encodeURIComponent(email)}`, {
                    mode: 'no-cors'
                }).catch(err => console.error('Erro ao registrar lead:', err));
            }

            setFeedback('Redirecionando para o WhatsApp com seu e-mail...', false);
            const message = `Olá Sean, gostaria de iniciar uma auditoria técnica. Meu e-mail comercial é: ${email}`;
            const url = `https://wa.me/5547996217735?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }
});
