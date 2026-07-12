document.addEventListener('DOMContentLoaded', () => {
    // 1. Simulated System Uptime clock in Header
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

    // 2. Dynamic "CPU Load" simulation (Crypto UI detail)
    const cpuLoadEl = document.getElementById('cpuLoad');
    
    function updateCpuLoad() {
        if (!cpuLoadEl) return;
        // Random drift around 0.8ms - 2.5ms
        const base = 1.0;
        const drift = Math.random() * 1.5;
        const load = (base + drift).toFixed(2);
        cpuLoadEl.textContent = load;
    }
    
    setInterval(updateCpuLoad, 4000);
    updateCpuLoad();

    // 3. Obsidian-style Node Graph Animation (Dense Network)
    (() => {
        const canvas = document.getElementById('obsidianNodes');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let width = canvas.width = canvas.parentElement.clientWidth;
        let height = canvas.height = canvas.parentElement.clientHeight;

        window.addEventListener('resize', () => {
            if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.clientWidth;
                height = canvas.height = canvas.parentElement.clientHeight;
                initGraph();
            }
        });

        const nodes = [];
        const hubs = [];
        const hubCount = 6;
        const innerCount = 145;
        const outerCount = 110;
        let localConnectionDistance = 60;
        const mouse = { x: null, y: null, radius: 120, activeNode: null };

        // STRICT MONOCHROME (Zinc / Off-white tones)
        const nodeColors = {
            hubDefault: 'rgba(244, 244, 245, 0.95)',  // zinc-100 (almost white)
            satDefault: 'rgba(161, 161, 170, 0.75)',  // zinc-400 (soft gray)
            outerDefault: 'rgba(113, 113, 122, 0.65)' // zinc-500 (darker off-white)
        };

        class Node {
            constructor(type = 'inner', parentHub = null) {
                this.type = type; // 'hub', 'inner', or 'outer'
                this.parentHub = parentHub;
                
                // Size
                if (type === 'hub') {
                    this.radius = Math.random() * 2 + 4.5;
                    this.color = nodeColors.hubDefault;
                } else if (type === 'outer') {
                    this.radius = Math.random() * 0.8 + 1.2;
                    this.color = nodeColors.outerDefault;
                } else {
                    this.radius = Math.random() * 1.2 + 1.4;
                    this.color = nodeColors.satDefault;
                }

                // Placement - organic scale relative to canvas size
                const angle = Math.random() * Math.PI * 2;
                let r;
                const maxRadius = Math.min(width, height) * 0.45;
                
                if (type === 'hub') {
                    r = Math.random() * (maxRadius * 0.35) + 20;
                } else if (type === 'outer') {
                    r = Math.random() * (maxRadius * 0.15) + (maxRadius * 0.8); // Outer ring boundary
                } else {
                    r = Math.random() * (maxRadius * 0.55) + 30; // Core nebula
                }

                this.x = (width / 2) + Math.cos(angle) * r;
                this.y = (height / 2) + Math.sin(angle) * r;
                
                this.vx = (Math.random() - 0.5) * 0.08;
                this.vy = (Math.random() - 0.5) * 0.08;
                
                this.orbitSpeed = (type === 'outer' ? 0.0001 : 0.0002) + Math.random() * 0.00015;
                this.angle = angle;
                this.orbitRadius = r;
                // Phase offset for organic breathing distortion
                this.phase = Math.random() * Math.PI * 2;
            }

            update() {
                this.angle += this.orbitSpeed;
                
                // Organic breathing distortion (non-strict circles)
                const breathing = Math.sin(Date.now() * 0.001 + this.phase) * 8;
                const organicRadius = this.orbitRadius + breathing;
                
                const targetX = (width / 2) + Math.cos(this.angle) * organicRadius;
                const targetY = (height / 2) + Math.sin(this.angle) * organicRadius;
                
                this.x += (targetX - this.x) * 0.04 + this.vx;
                this.y += (targetY - this.y) * 0.04 + this.vy;

                // Mouse interaction
                if (mouse.x !== null && mouse.y !== null && this.type !== 'outer') {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        this.x -= (dx / dist) * force * 0.4;
                        this.y -= (dy / dist) * force * 0.4;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = mouse.activeNode === this ? '#ffffff' : this.color;
                ctx.fill();
                
                if (this.type === 'hub' || mouse.activeNode === this) {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius + 3, 0, Math.PI * 2);
                    ctx.strokeStyle = mouse.activeNode === this ? 'rgba(255, 255, 255, 0.4)' : 'rgba(250, 250, 250, 0.08)';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        function initGraph() {
            nodes.length = 0;
            hubs.length = 0;
            
            // Adjust connection distance dynamically based on size
            localConnectionDistance = Math.min(width, height) * 0.14;

            // Create hubs
            for (let i = 0; i < hubCount; i++) {
                const hub = new Node('hub');
                hubs.push(hub);
                nodes.push(hub);
            }

            // Create core inner nodes linked to hubs
            for (let i = 0; i < innerCount; i++) {
                const randomHub = hubs[Math.floor(Math.random() * hubs.length)];
                const node = new Node('inner', randomHub);
                nodes.push(node);
            }

            // Create outer shell nodes (unconnected outer ring dots)
            for (let i = 0; i < outerCount; i++) {
                nodes.push(new Node('outer'));
            }
        }

        initGraph();

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;

            // Find closest node to highlight (excluding outer nodes)
            let closestDist = Infinity;
            let closestNode = null;
            nodes.forEach(node => {
                if (node.type === 'outer') return;
                const dist = Math.hypot(node.x - mouse.x, node.y - mouse.y);
                if (dist < 20 && dist < closestDist) {
                    closestDist = dist;
                    closestNode = node;
                }
            });
            mouse.activeNode = closestNode;
        });

        canvas.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
            mouse.activeNode = null;
        });

        function animate() {
            ctx.clearRect(0, 0, width, height);

            // 1. Draw connections (only for inner / hub nodes)
            nodes.forEach((nodeA, idxA) => {
                if (nodeA.type === 'outer') return;

                // Parent Hub connection
                if (nodeA.parentHub) {
                    const isHighlighted = (mouse.activeNode === nodeA || mouse.activeNode === nodeA.parentHub);
                    ctx.beginPath();
                    ctx.moveTo(nodeA.x, nodeA.y);
                    ctx.lineTo(nodeA.parentHub.x, nodeA.parentHub.y);
                    ctx.strokeStyle = isHighlighted ? 'rgba(255, 255, 255, 0.55)' : 'rgba(161, 161, 170, 0.18)';
                    ctx.lineWidth = isHighlighted ? 1.2 : 0.6;
                    ctx.stroke();
                }

                // Nearby connections
                for (let idxB = idxA + 1; idxB < nodes.length; idxB++) {
                    const nodeB = nodes[idxB];
                    if (nodeB.type === 'outer') continue;
                    
                    const dist = Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y);
                    if (dist < localConnectionDistance) {
                        const isHighlighted = (mouse.activeNode === nodeA || mouse.activeNode === nodeB);
                        const baseAlpha = (1 - (dist / localConnectionDistance)) * 0.22;
                        const alpha = isHighlighted ? 0.5 : baseAlpha;
                        
                        ctx.beginPath();
                        ctx.moveTo(nodeA.x, nodeA.y);
                        ctx.lineTo(nodeB.x, nodeB.y);
                        ctx.strokeStyle = isHighlighted ? 'rgba(255, 255, 255, 0.45)' : `rgba(161, 161, 170, ${alpha})`;
                        ctx.lineWidth = isHighlighted ? 1.0 : 0.5;
                        ctx.stroke();
                    }
                }
            });

            // 2. Draw & Update nodes
            nodes.forEach(node => {
                node.update();
                node.draw();
            });

            requestAnimationFrame(animate);
        }

        animate();
    })();

    // 4. Audit CTA WhatsApp Redirection & Google Sheets Integration
    const auditBtn = document.getElementById('auditBtn');
    const auditEmail = document.getElementById('auditEmail');
    
    // Insira a URL da sua Web App do Google Apps Script aqui para salvar os leads na planilha
    const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyjO4lpTS5uA-smXUTWzm2NKlHE-FepiSBXGpj3kJcCbXjuCmqlpeM9qegUk1RlDwFD-w/exec'; 

    if (auditBtn && auditEmail) {
        auditBtn.addEventListener('click', () => {
            const email = auditEmail.value.trim();
            if (!email) {
                alert('Por favor, insira seu e-mail comercial para iniciarmos a auditoria técnica.');
                return;
            }
            
            // Envia para o Google Sheets em background se a URL estiver configurada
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
