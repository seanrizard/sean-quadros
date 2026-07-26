document.addEventListener('DOMContentLoaded', () => {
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

    // 3. NEXUS GROWTH ENGINE (Interactive Animated Vector Visual)
    // Replaces the old node globe with a powerful RevOps/Growth vector engine
    (() => {
        const canvas = document.getElementById('nexusCanvas') || document.getElementById('obsidianNodes');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let width = canvas.width = canvas.parentElement.clientWidth;
        let height = canvas.height = canvas.parentElement.clientHeight;

        window.addEventListener('resize', () => {
            if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.clientWidth;
                height = canvas.height = canvas.parentElement.clientHeight;
            }
        });

        // Pointer state for 3D tilt & interaction
        const pointer = {
            x: width / 2,
            y: height / 2,
            targetX: width / 2,
            targetY: height / 2,
            tiltX: 0,
            tiltY: 0,
            hoveredNode: null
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

        // Data nodes for RevOps & Marketing Performance
        const nodes = [
            { label: 'RevOps Engine', val: '+180% Adoption', angle: 0, dist: 130, color: '#CBD5E1' },
            { label: 'Core Vitals', val: '98/100 PSI', angle: (Math.PI * 2) / 5 * 1, dist: 155, color: '#00FF9D' },
            { label: 'B2B Pipeline', val: '2x Records', angle: (Math.PI * 2) / 5 * 2, dist: 140, color: '#94A3B8' },
            { label: 'Meta Performance', val: '100% Sold Out', angle: (Math.PI * 2) / 5 * 3, dist: 165, color: '#E4E7EB' },
            { label: 'Data Architecture', val: 'Dynamic Stack', angle: (Math.PI * 2) / 5 * 4, dist: 135, color: '#10B981' }
        ];

        // Pulses flowing along curves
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

        function animate() {
            ctx.clearRect(0, 0, width, height);

            // Lerp pointer for ultra-smooth 3D tilt
            pointer.x += (pointer.targetX - pointer.x) * 0.05;
            pointer.y += (pointer.targetY - pointer.y) * 0.05;

            const cx = width / 2;
            const cy = height / 2;

            pointer.tiltX = ((pointer.y - cy) / cy) * 15; // deg
            pointer.tiltY = ((pointer.x - cx) / cx) * -15; // deg

            rotationAngle += 0.003;

            ctx.save();
            ctx.translate(cx, cy);

            // 1. Draw HUD Outer Grid Circles
            const outerR = Math.min(width, height) * 0.38;

            ctx.beginPath();
            ctx.arc(0, 0, outerR, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Concentric dashed ring
            ctx.beginPath();
            ctx.arc(0, 0, outerR * 0.75, 0, Math.PI * 2);
            ctx.setLineDash([4, 12]);
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.18)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.setLineDash([]);

            // Inner silver core ring
            ctx.beginPath();
            ctx.arc(0, 0, outerR * 0.35, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // 2. Rotating HUD Ticks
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
                ctx.strokeStyle = 'rgba(203, 213, 225, 0.32)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            ctx.restore();

            // 3. Draw Connecting Vector Beams (Curved Paths)
            const calculatedNodePositions = nodes.map((node, i) => {
                const currentAngle = node.angle + rotationAngle * (i % 2 === 0 ? 1 : -0.6);
                const nx = Math.cos(currentAngle) * (outerR * 0.65);
                const ny = Math.sin(currentAngle) * (outerR * 0.65);
                return { x: nx, y: ny, ...node };
            });

            // Draw center connections to all nodes
            calculatedNodePositions.forEach(node => {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(node.x, node.y);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
                ctx.lineWidth = 1;
                ctx.stroke();
            });

            // Draw node-to-node bezier curves
            for (let i = 0; i < calculatedNodePositions.length; i++) {
                const nextIdx = (i + 1) % calculatedNodePositions.length;
                const n1 = calculatedNodePositions[i];
                const n2 = calculatedNodePositions[nextIdx];

                ctx.beginPath();
                ctx.moveTo(n1.x, n1.y);
                ctx.quadraticCurveTo(0, 0, n2.x, n2.y);
                ctx.strokeStyle = 'rgba(203, 213, 225, 0.2)';
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }

            // 4. Animate Data Pulses along curves
            pulses.forEach(pulse => {
                pulse.progress += pulse.speed;
                if (pulse.progress >= 1) pulse.progress = 0;

                const n1 = calculatedNodePositions[pulse.sourceNodeIdx];
                const n2 = calculatedNodePositions[pulse.targetNodeIdx];

                // Quadratic bezier interpolation: (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2
                const t = pulse.progress;
                const px = (1 - t) * (1 - t) * n1.x + 2 * (1 - t) * t * 0 + t * t * n2.x;
                const py = (1 - t) * (1 - t) * n1.y + 2 * (1 - t) * t * 0 + t * t * n2.y;

                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = '#00FF9D';
                ctx.shadowColor = '#00FF9D';
                ctx.shadowBlur = 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            // 5. Central Core (Quantum Energy Sphere)
            const coreGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 45);
            coreGlow.addColorStop(0, 'rgba(228, 231, 235, 0.8)');
            coreGlow.addColorStop(0.5, 'rgba(203, 213, 225, 0.2)');
            coreGlow.addColorStop(1, 'rgba(203, 213, 225, 0)');

            ctx.beginPath();
            ctx.arc(0, 0, 45, 0, Math.PI * 2);
            ctx.fillStyle = coreGlow;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.shadowColor = '#E4E7EB';
            ctx.shadowBlur = 15;
            ctx.fill();
            ctx.shadowBlur = 0;

            // 6. Render Nodes & Labels
            calculatedNodePositions.forEach(node => {
                // Node Glow & Dot
                ctx.beginPath();
                ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
                ctx.fillStyle = node.color;
                ctx.shadowColor = node.color;
                ctx.shadowBlur = 12;
                ctx.fill();
                ctx.shadowBlur = 0;

                // Node Outer Ring
                ctx.beginPath();
                ctx.arc(node.x, node.y, 9, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.lineWidth = 1;
                ctx.stroke();

                // Labels HUD Badge
                ctx.font = '10px "JetBrains Mono", monospace';
                ctx.fillStyle = '#FFFFFF';
                ctx.fillText(node.label.toUpperCase(), node.x + 14, node.y - 4);

                ctx.font = '9px "JetBrains Mono", monospace';
                ctx.fillStyle = node.color;
                ctx.fillText(node.val, node.x + 14, node.y + 8);
            });

            ctx.restore();

            requestAnimationFrame(animate);
        }

        animate();
    })();

    // 4. Apple Glass Card 3D Tilt Effect on Hover
    const glassCards = document.querySelectorAll('.apple-glass-card');
    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // 5. Audit CTA WhatsApp Redirection & Google Sheets Integration
    const auditBtn = document.getElementById('auditBtn');
    const auditEmail = document.getElementById('auditEmail');
    const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyjO4lpTS5uA-smXUTWzm2NKlHE-FepiSBXGpj3kJcCbXjuCmqlpeM9qegUk1RlDwFD-w/exec'; 

    if (auditBtn && auditEmail) {
        auditBtn.addEventListener('click', () => {
            const email = auditEmail.value.trim();
            if (!email) {
                alert('Por favor, insira seu e-mail comercial para iniciarmos a auditoria técnica.');
                return;
            }
            
            if (GOOGLE_SHEETS_WEBAPP_URL) {
                fetch(`${GOOGLE_SHEETS_WEBAPP_URL}?email=${encodeURIComponent(email)}`, {
                    mode: 'no-cors'
                }).catch(err => console.error('Erro ao registrar lead:', err));
            }

            const message = `Olá Sean, gostaria de iniciar uma auditoria técnica. Meu e-mail comercial é: ${email}`;
            const url = `https://wa.me/5547996217735?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    }
});
