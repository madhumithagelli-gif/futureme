document.addEventListener('DOMContentLoaded', () => {
    
    // -------------------------------------------------------------
    // CLIENT SIDE ROUTER & CORE STATE VARIABLES
    // -------------------------------------------------------------
    let currentProfile = null;
    let selectedValues = [];
    const chatStreamContainer = document.getElementById('chat-stream-container');

    function showView(viewId) {
        // Fade out active views, activate selected view
        const views = document.querySelectorAll('.app-view');
        views.forEach(v => {
            if (v.classList.contains('active-view')) {
                v.style.opacity = '0';
                setTimeout(() => {
                    v.classList.remove('active-view');
                    const target = document.getElementById(viewId);
                    target.classList.add('active-view');
                    setTimeout(() => {
                        target.style.opacity = '1';
                    }, 50);
                }, 400);
            }
        });
    }

    let isLoggedIn = false;

    // Check if temporal profile exists on startup
    async function checkActiveProfile() {
        try {
            const res = await fetch('/api/profile');
            const data = await res.json();
            if (data && data.name) {
                currentProfile = data;
                setupDashboardDetails(data);
                const enterBtn = document.getElementById('enter-app-nav-btn');
                if (enterBtn) enterBtn.textContent = "Dashboard";
            }
            showView('view-landing');
        } catch (err) {
            console.error("Error checking profile startup:", err);
            showView('view-landing');
        }
    }
    
    checkActiveProfile();

    // -------------------------------------------------------------
    // PARTICLE ENGINE SYSTEM
    // -------------------------------------------------------------
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.2 - 0.1;
            this.speedY = Math.random() * -0.3 - 0.1; // Slow upward float
            this.alpha = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = '#06b6d4';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function initParticles() {
        particlesArray = [];
        const count = Math.min(Math.floor(window.innerWidth / 15), 100);
        for(let i=0; i<count; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for(let i=0; i<particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // -------------------------------------------------------------
    // LANDING VIEW LOGIC (STICKY NAV, TYPEWRITER CHAT, SLIDER)
    // -------------------------------------------------------------
    // Sticky Nav
    const navbar = document.getElementById('main-navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Toggle Menu
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('mobile-active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
        spans[1].style.opacity = navMenu.classList.contains('mobile-active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('mobile-active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none'; spans[1].style.opacity = '1'; spans[2].style.transform = 'none';
        });
    });

    // Typewriter Simulation Chat Script
    const dialogScript = [
        { sender: 'user', text: "I'm afraid I'll never succeed." },
        { sender: 'future', text: "You do succeed. Not because you never fail, but because you never stop trying." }
    ];

    function executeChatSequence() {
        if (!chatStreamContainer) return;
        chatStreamContainer.innerHTML = '';
        
        setTimeout(() => {
            const userMsg = document.createElement('div');
            userMsg.className = 'message user';
            userMsg.innerHTML = `<p>${dialogScript[0].text}</p>`;
            chatStreamContainer.appendChild(userMsg);
            
            setTimeout(() => {
                const futureMsg = document.createElement('div');
                futureMsg.className = 'message future-you typing-cursor';
                chatStreamContainer.appendChild(futureMsg);
                
                let letterIdx = 0;
                const fullText = dialogScript[1].text;
                
                function typeLetter() {
                    if (letterIdx < fullText.length) {
                        futureMsg.innerHTML = `<p>${fullText.substring(0, letterIdx + 1)}</p>`;
                        letterIdx++;
                        setTimeout(typeLetter, 40); 
                    } else {
                        futureMsg.classList.remove('typing-cursor');
                        setTimeout(executeChatSequence, 8000); // Loop sequence
                    }
                }
                typeLetter();
            }, 1200);
        }, 500);
    }
    executeChatSequence();

    // Spotlight Cursor effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // Interactive Slider Timeline Insight Matrix
    const slider = document.getElementById('age-range-slider');
    const ageDisplay = document.getElementById('age-display-value');
    const insightText = document.getElementById('dynamic-insight-text');
    const labelsArray = document.querySelectorAll('#slider-labels span');

    const databaseInsights = [
        "In 1 year, you've established operational consistency. Those early habits that felt friction-heavy are now subconscious loops.",
        "In 5 years, your compound output has transformed into structural reality. You have achieved complete geographical leverage.",
        "In 10 years, you've built the life you're dreaming about today. Every obstacle you face right now became structural foundation.",
        "In 20 years, you look back with deep gratitude for the quiet, difficult decisions you are making today. The legacy is secure."
    ];

    const sliderLabels = ["1 Year", "5 Years", "10 Years", "20 Years"];

    if (slider) {
        slider.addEventListener('input', (e) => {
            const index = parseInt(e.target.value);
            
            // Update slider displays
            ageDisplay.textContent = sliderLabels[index];
            insightText.textContent = `"${databaseInsights[index]}"`;
            
            // Cycle active chip styling
            labelsArray.forEach((lbl, idx) => {
                if (idx === index) {
                    lbl.classList.add('active');
                } else {
                    lbl.classList.remove('active');
                }
            });
        });

        // Clickable Labels
        labelsArray.forEach(lbl => {
            lbl.addEventListener('click', () => {
                const idx = parseInt(lbl.getAttribute('data-index'));
                slider.value = idx;
                slider.dispatchEvent(new Event('input'));
            });
        });
    }

    // Scroll reveal triggers
    const revealElements = document.querySelectorAll('.reveal');
    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Run on startup

    // Start Journey & Enter App Triggers
    const enterAppNavBtn = document.getElementById('enter-app-nav-btn');
    const startJourneyBtns = document.querySelectorAll('.start-journey-trigger');

    if (enterAppNavBtn) {
        enterAppNavBtn.addEventListener('click', () => {
            if (currentProfile) {
                if (isLoggedIn) {
                    showView('view-dashboard');
                } else {
                    // Show reconnection modal
                    const modal = document.getElementById('reconnect-modal');
                    const modalName = document.getElementById('reconnect-user-name');
                    if (modalName) modalName.textContent = currentProfile.name;
                    if (modal) modal.classList.add('active-modal');
                }
            } else {
                showView('view-onboarding');
            }
        });
    }

    // Reconnect Modal Button hooks
    const reconnectAcceptBtn = document.getElementById('reconnect-accept-btn');
    const reconnectResetBtn = document.getElementById('reconnect-reset-btn');
    const reconnectModal = document.getElementById('reconnect-modal');

    if (reconnectAcceptBtn) {
        reconnectAcceptBtn.addEventListener('click', () => {
            isLoggedIn = true;
            if (reconnectModal) reconnectModal.classList.remove('active-modal');
            const enterBtn = document.getElementById('enter-app-nav-btn');
            if (enterBtn) enterBtn.textContent = "Dashboard";
            showView('view-dashboard');
            loadChatHistory();
            loadMemories();
            loadGoals();
        });
    }

    if (reconnectResetBtn) {
        reconnectResetBtn.addEventListener('click', async () => {
            if (confirm("WARNING: resetting temporal link will completely wipe your future identity projection, goals logs, and timelines. Proceed?")) {
                try {
                    await fetch('/api/profile', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({})
                    });
                    currentProfile = null;
                    isLoggedIn = false;
                    const enterBtn = document.getElementById('enter-app-nav-btn');
                    if (enterBtn) enterBtn.textContent = "Log In";
                    if (reconnectModal) reconnectModal.classList.remove('active-modal');
                    showView('view-onboarding');
                } catch (err) {
                    console.error("Error resetting profile linkage:", err);
                }
            }
        });
    }

    startJourneyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentProfile) {
                // If profile exists, trigger the reconnect modal first
                enterAppNavBtn.click();
            } else {
                showView('view-onboarding');
            }
        });
    });


    // -------------------------------------------------------------
    // ONBOARDING WIZARD MANAGER
    // -------------------------------------------------------------
    const prevBtn = document.getElementById('onboard-prev-btn');
    const nextBtn = document.getElementById('onboard-next-btn');
    const progressFill = document.getElementById('onboarding-progress');
    const stepNumText = document.getElementById('onboard-step-number');
    const exitOnboardBtn = document.querySelector('.exit-onboard-btn');
    let currentStep = 1;

    if (exitOnboardBtn) {
        exitOnboardBtn.addEventListener('click', () => {
            showView('view-landing');
        });
    }

    function updateOnboardingStep() {
        // Toggle step content
        const steps = document.querySelectorAll('.onboard-step');
        steps.forEach(s => {
            const stepVal = parseInt(s.getAttribute('data-step'));
            if (stepVal === currentStep) {
                s.classList.add('active-step');
            } else {
                s.classList.remove('active-step');
            }
        });

        // Set control states
        stepNumText.textContent = `0${currentStep}`;
        progressFill.style.width = `${(currentStep / 4) * 100}%`;
        
        if (currentStep === 1) {
            prevBtn.style.visibility = 'hidden';
            nextBtn.textContent = "Next Step";
        } else {
            prevBtn.style.visibility = 'visible';
            if (currentStep === 4) {
                nextBtn.textContent = "Calibrate Temporal Link";
            } else {
                nextBtn.textContent = "Next Step";
            }
        }
    }

    // Step 2 Chip Selector
    const chipContainer = document.getElementById('values-chips');
    if (chipContainer) {
        chipContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('value-chip')) {
                const value = e.target.getAttribute('data-value');
                if (e.target.classList.contains('selected')) {
                    e.target.classList.remove('selected');
                    selectedValues = selectedValues.filter(v => v !== value);
                } else {
                    if (selectedValues.length >= 4) {
                        alert("You can select up to 4 core value anchors to maintain focus accuracy.");
                        return;
                    }
                    e.target.classList.add('selected');
                    selectedValues.push(value);
                }
            }
        });
    }

    // Next / Submit Wizard Click
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep < 4) {
                // Perform light validation per step
                if (currentStep === 1) {
                    const name = document.getElementById('user-name').value.trim();
                    const age = document.getElementById('user-age').value;
                    const profession = document.getElementById('user-profession').value.trim();
                    if (!name || !age || !profession) {
                        alert("Please complete all structural parameters to calibrate temporal vectors.");
                        return;
                    }
                } else if (currentStep === 2) {
                    if (selectedValues.length === 0) {
                        alert("Please select at least 1 core value anchor to initialize neural frameworks.");
                        return;
                    }
                } else if (currentStep === 3) {
                    const anxieties = document.getElementById('user-anxieties').value.trim();
                    const aspirations = document.getElementById('user-aspirations').value.trim();
                    if (!anxieties || !aspirations) {
                        alert("Honesty is essential. Please map your primary anxieties and goals to calibrate.");
                        return;
                    }
                }
                
                currentStep++;
                updateOnboardingStep();
            } else {
                // Stage 4 submit & Calibration loading logic
                const journal = document.getElementById('user-journal').value.trim();
                if (!journal) {
                    alert("Please write a snapshot journal log to complete the temporal map.");
                    return;
                }

                initiateTemporalCalibration();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateOnboardingStep();
            }
        });
    }

    // Perform sequential calibration log loading overlay
    function initiateTemporalCalibration() {
        const overlay = document.getElementById('neural-calibration-log');
        const logStream = document.getElementById('calibration-log-stream');
        
        overlay.classList.add('active-loader');
        
        const nameVal = document.getElementById('user-name').value;
        const targetAgeVal = document.getElementById('target-age').value;

        const logs = [
            `[LOG] Extracting cognitive signatures from journal footprint...`,
            `[LOG] Isolating current age vectors...`,
            `[LOG] Loading value framework vectors: [${selectedValues.join(', ')}]...`,
            `[LOG] Mapping structural anxieties onto chronological models...`,
            `[LOG] Projecting chronological goals for age threshold ${targetAgeVal}...`,
            `[LOG] Initializing Google Gemini identity synthesis model...`,
            `[LOG] Activating secure quantum timeline calibration link...`,
            `[LOG] Temporal connection fully initialized. Greeting future self.`
        ];

        let logIndex = 0;
        
        function appendLog() {
            if (logIndex < logs.length) {
                const entry = document.createElement('div');
                entry.textContent = logs[logIndex];
                logStream.appendChild(entry);
                logStream.scrollTop = logStream.scrollHeight;
                logIndex++;
                setTimeout(appendLog, 450);
            } else {
                // Calibration complete -> Submit profile details
                submitTemporalProfile();
            }
        }
        
        setTimeout(appendLog, 500);
    }

    async function submitTemporalProfile() {
        const customValue = document.getElementById('custom-values').value.trim();
        const finalValues = [...selectedValues];
        if (customValue) finalValues.push(customValue);

        const profileData = {
            name: document.getElementById('user-name').value.trim(),
            currentAge: parseInt(document.getElementById('user-age').value),
            targetAge: parseInt(document.getElementById('target-age').value),
            profession: document.getElementById('user-profession').value.trim(),
            values: finalValues,
            anxieties: document.getElementById('user-anxieties').value.trim(),
            aspirations: document.getElementById('user-aspirations').value.trim(),
            journal: document.getElementById('user-journal').value.trim()
        };

        try {
            const res = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
            const data = await res.json();
            
            if (data.success) {
                // Hide loaders & reset forms
                document.getElementById('neural-calibration-log').classList.remove('active-loader');
                document.getElementById('onboarding-form').reset();
                selectedValues = [];
                document.querySelectorAll('.value-chip').forEach(c => c.classList.remove('selected'));
                currentStep = 1;
                updateOnboardingStep();

                // Setup dashboard view
                currentProfile = data.profile;
                setupDashboardDetails(data.profile);
                showView('view-dashboard');

                // Load database elements
                loadChatHistory();
                loadMemories();
                loadGoals();
            } else {
                alert("Calibrator error. Timeline coordinates collapsed. Please retry.");
                document.getElementById('neural-calibration-log').classList.remove('active-loader');
            }
        } catch (err) {
            console.error("Error submitting timeline profile:", err);
            alert("Connection error mapping timeline coordinates.");
            document.getElementById('neural-calibration-log').classList.remove('active-loader');
        }
    }

    function setupDashboardDetails(profile) {
        document.getElementById('dash-future-age-display').textContent = profile.targetAge;
        document.getElementById('dash-user-name').textContent = profile.name;
        document.getElementById('dash-user-profession').textContent = profile.profession;
        document.getElementById('chat-header-age').textContent = `Age ${profile.targetAge}`;
    }


    // -------------------------------------------------------------
    // DASHBOARD WORKSPACE NAVIGATION & CONTROLS
    // -------------------------------------------------------------
    const dashNavButtons = document.querySelectorAll('.dash-nav-btn');
    const subviews = document.querySelectorAll('.dash-subview');

    dashNavButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Switch navigation highlight
            dashNavButtons.forEach(b => b.classList.remove('active-tab'));
            btn.classList.add('active-tab');

            // Switch subview
            subviews.forEach(sv => {
                if (sv.id === `subview-${tabId}`) {
                    sv.classList.add('active-subview');
                } else {
                    sv.classList.remove('active-subview');
                }
            });
        });
    });

    // Reset Temporal Link Dialog trigger
    const resetProfileBtn = document.getElementById('reset-profile-trigger');
    if (resetProfileBtn) {
        resetProfileBtn.addEventListener('click', async () => {
            if (confirm("WARNING: resetting temporal link will completely wipe your future identity projection, goals logs, and timelines. Proceed?")) {
                try {
                    await fetch('/api/profile', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({})
                    });
                    currentProfile = null;
                    isLoggedIn = false;
                    const enterBtn = document.getElementById('enter-app-nav-btn');
                    if (enterBtn) enterBtn.textContent = "Log In";
                    showView('view-onboarding');
                } catch (err) {
                    console.error("Error resetting profile linkage:", err);
                }
            }
        });
    }

    // Sign Out Hook
    const signOutBtn = document.getElementById('sign-out-trigger');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', () => {
            isLoggedIn = false;
            const enterBtn = document.getElementById('enter-app-nav-btn');
            if (enterBtn) enterBtn.textContent = "Log In";
            showView('view-landing');
        });
    }


    // -------------------------------------------------------------
    // DIALOGUE HUB CONTROLLER
    // -------------------------------------------------------------
    const chatInput = document.getElementById('chat-input-box');
    const sendChatBtn = document.getElementById('send-chat-btn');
    const chatMessagesContainer = document.getElementById('dash-chat-messages');
    const clearChatBtn = document.getElementById('clear-chat-btn');

    async function loadChatHistory() {
        try {
            const res = await fetch('/api/chat/history');
            const history = await res.json();
            
            chatMessagesContainer.innerHTML = '';
            
            // Prepend link calibration alert
            const initMsg = document.createElement('div');
            initMsg.className = 'message future-you system-calibration-msg';
            initMsg.innerHTML = `<p>[TEMPORAL SYNCHRONIZATION ESTABLISHED VIA COGNITIVE CALIBRATORS]</p><p class="timestamp">Ready for past-self dialogue</p>`;
            chatMessagesContainer.appendChild(initMsg);

            history.forEach(h => {
                const bubble = document.createElement('div');
                bubble.className = `message ${h.sender === 'user' ? 'user' : 'future-you'}`;
                bubble.innerHTML = `<p>${h.text}</p><p class="timestamp">${formatTime(h.timestamp)}</p>`;
                chatMessagesContainer.appendChild(bubble);
            });

            scrollToChatBottom();
        } catch (err) {
            console.error("Error loading chat logs:", err);
        }
    }

    async function transmitChatMessage() {
        const msgText = chatInput.value.trim();
        if (!msgText) return;

        // Render user message instantly
        const userBubble = document.createElement('div');
        userBubble.className = 'message user';
        userBubble.innerHTML = `<p>${msgText}</p><p class="timestamp">Just now</p>`;
        chatMessagesContainer.appendChild(userBubble);
        
        chatInput.value = '';
        scrollToChatBottom();

        // Render standard typing indicator bubble
        const typingBubble = document.createElement('div');
        typingBubble.className = 'message future-you typing-cursor';
        typingBubble.innerHTML = `<p>Future Self is synchronizing temporal matrices...</p>`;
        chatMessagesContainer.appendChild(typingBubble);
        scrollToChatBottom();

        // Disable input
        chatInput.disabled = true;
        sendChatBtn.disabled = true;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msgText })
            });
            const data = await response.json();

            // Clear typing bubble
            chatMessagesContainer.removeChild(typingBubble);

            if (data.response) {
                // Append futuristic dialogue with beautiful typewriter scrolling animation
                const replyBubble = document.createElement('div');
                replyBubble.className = 'message future-you typing-cursor';
                chatMessagesContainer.appendChild(replyBubble);
                scrollToChatBottom();

                let letterIdx = 0;
                const replyText = data.response;

                function typeReply() {
                    if (letterIdx < replyText.length) {
                        replyBubble.innerHTML = `<p>${replyText.substring(0, letterIdx + 1)}</p><p class="timestamp">Just now</p>`;
                        letterIdx += 2; // Speeds up typewriter flow slightly for comfort
                        scrollToChatBottom();
                        setTimeout(typeReply, 15);
                    } else {
                        replyBubble.classList.remove('typing-cursor');
                        // Reset inputs
                        chatInput.disabled = false;
                        sendChatBtn.disabled = false;
                        chatInput.focus();
                    }
                }
                typeReply();

            } else {
                chatInput.disabled = false;
                sendChatBtn.disabled = false;
                const errorBubble = document.createElement('div');
                errorBubble.className = 'message future-you system-calibration-msg';
                errorBubble.innerHTML = `<p>[ERROR: Temporal synchronization connection disrupted. API feedback loop invalid.]</p>`;
                chatMessagesContainer.appendChild(errorBubble);
                scrollToChatBottom();
            }

        } catch (err) {
            console.error("Transmission error:", err);
            chatInput.disabled = false;
            sendChatBtn.disabled = false;
            chatMessagesContainer.removeChild(typingBubble);
        }
    }

    if (sendChatBtn) {
        sendChatBtn.addEventListener('click', transmitChatMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                transmitChatMessage();
            }
        });
    }

    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', async () => {
            if (confirm("Are you sure you want to clear the chronological chat conversation? This cannot be undone.")) {
                try {
                    await fetch('/api/chat/clear', { method: 'POST' });
                    loadChatHistory();
                } catch (err) {
                    console.error("Error clearing logs:", err);
                }
            }
        });
    }

    function scrollToChatBottom() {
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    function formatTime(isoStr) {
        try {
            const d = new Date(isoStr);
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch {
            return "Just now";
        }
    }


    // -------------------------------------------------------------
    // MEMORY VAULT MODULE CONTROLS
    // -------------------------------------------------------------
    const addMemoryForm = document.getElementById('add-memory-form');
    const memoriesListFeed = document.getElementById('memories-list-feed');

    async function loadMemories() {
        try {
            const res = await fetch('/api/memories');
            const list = await res.json();
            
            memoriesListFeed.innerHTML = '';
            
            if (list.length === 0) {
                memoriesListFeed.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">🔓</div>
                        <p>No lifecycle memories logged yet. Add your first memory above to feed your Future Self's cognitive engine.</p>
                    </div>`;
                return;
            }

            list.forEach(m => {
                const card = document.createElement('div');
                card.className = 'memory-card glass-panel';
                card.setAttribute('data-category', m.category);
                
                card.innerHTML = `
                    <div class="memory-card-header">
                        <div class="mem-meta">
                            <span class="mem-badge">${m.category}</span>
                            <span class="mem-priority">${m.importance} Anchor</span>
                        </div>
                        <button class="delete-mem-btn" data-id="${m.id}" title="Erase anchor">×</button>
                    </div>
                    <h4>${m.title}</h4>
                    <p>${m.content}</p>
                `;
                
                memoriesListFeed.appendChild(card);
            });

            // Bind Delete listeners
            document.querySelectorAll('.delete-mem-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const id = btn.getAttribute('data-id');
                    if (confirm("Are you sure you want to delete this memory anchor? Your Future Self will instantly lose this context.")) {
                        try {
                            const res = await fetch(`/api/memories/${id}`, { method: 'DELETE' });
                            if (res.ok) loadMemories();
                        } catch (err) {
                            console.error("Delete error:", err);
                        }
                    }
                });
            });

        } catch (err) {
            console.error("Error loading memories:", err);
        }
    }

    if (addMemoryForm) {
        addMemoryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const payload = {
                title: document.getElementById('mem-title').value.trim(),
                category: document.getElementById('mem-category').value,
                importance: document.getElementById('mem-importance').value,
                content: document.getElementById('mem-content').value.trim()
            };

            try {
                const res = await fetch('/api/memories', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                if (res.ok) {
                    addMemoryForm.reset();
                    loadMemories();
                }
            } catch (err) {
                console.error("Error storing memory anchor:", err);
            }
        });
    }


    // -------------------------------------------------------------
    // GOAL TELEMETRY MODULE CONTROLS
    // -------------------------------------------------------------
    const addGoalForm = document.getElementById('add-goal-form');
    const goalsTimelineFeed = document.getElementById('goals-timeline-feed');
    const radialPercentage = document.getElementById('telemetry-percentage');
    const radialPanel = document.getElementById('telemetry-percentage').parentNode;
    const critiqueText = document.getElementById('telemetry-critique');

    async function loadGoals() {
        try {
            const res = await fetch('/api/goals');
            const list = await res.json();
            
            goalsTimelineFeed.innerHTML = '';
            
            if (list.length === 0) {
                goalsTimelineFeed.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">📈</div>
                        <p>No operational milestones logged. Calibrate a compound goal above to initiate timeline vectors.</p>
                    </div>`;
                calculateVelocityPercentage(0, 0);
                return;
            }

            // Group goals by temporal slot
            const groups = {
                "1 Year": [],
                "5 Years": [],
                "10 Years": [],
                "20 Years": []
            };

            list.forEach(g => {
                if (groups[g.targetTime]) {
                    groups[g.targetTime].push(g);
                }
            });

            let totalCount = list.length;
            let achievedCount = 0;

            // Render groups chronologically
            Object.keys(groups).forEach(slotKey => {
                const slotGoals = groups[slotKey];
                if (slotGoals.length === 0) return;

                const groupContainer = document.createElement('div');
                groupContainer.className = 'timeline-slot-group';
                
                groupContainer.innerHTML = `
                    <div class="timeline-slot-badge"></div>
                    <div class="timeline-slot-title">${slotKey} Horizon</div>
                    <div class="slot-goals-list" id="slot-list-${slotKey.replace(' ', '-')}"></div>
                `;

                goalsTimelineFeed.appendChild(groupContainer);
                const listSubFeed = document.getElementById(`slot-list-${slotKey.replace(' ', '-')}`);

                slotGoals.forEach(g => {
                    const isAcc = g.status === 'Accomplished';
                    if (isAcc) achievedCount++;

                    const item = document.createElement('div');
                    item.className = `goal-item ${isAcc ? 'accomplished' : ''}`;
                    
                    item.innerHTML = `
                        <label class="goal-check-label">
                            <input type="checkbox" class="goal-toggle-box" data-id="${g.id}" ${isAcc ? 'checked' : ''}>
                            <span class="custom-checkbox"></span>
                            <span>${g.title} <span class="goal-tag">${g.category}</span></span>
                        </label>
                        <button class="delete-goal-btn" data-id="${g.id}">×</button>
                    `;

                    listSubFeed.appendChild(item);
                });
            });

            // Bind checkbox toggles
            document.querySelectorAll('.goal-toggle-box').forEach(box => {
                box.addEventListener('change', async () => {
                    const id = box.getAttribute('data-id');
                    try {
                        const res = await fetch(`/api/goals/toggle/${id}`, { method: 'POST' });
                        if (res.ok) loadGoals();
                    } catch (err) {
                        console.error("Toggle error:", err);
                    }
                });
            });

            // Bind Delete Goal triggers
            document.querySelectorAll('.delete-goal-btn').forEach(btn => {
                btn.addEventListener('click', async () => {
                    const id = btn.getAttribute('data-id');
                    if (confirm("Are you sure you want to delete this goal milestone?")) {
                        try {
                            const res = await fetch(`/api/goals/${id}`, { method: 'DELETE' });
                            if (res.ok) loadGoals();
                        } catch (err) {
                            console.error("Delete error:", err);
                        }
                    }
                });
            });

            calculateVelocityPercentage(achievedCount, totalCount);

        } catch (err) {
            console.error("Error loading goals:", err);
        }
    }

    function calculateVelocityPercentage(achieved, total) {
        if (total === 0) {
            radialPercentage.textContent = "0%";
            radialPanel.style.background = `radial-gradient(closest-side, var(--bg-deep) 79%, transparent 80% 100%), conic-gradient(rgba(255, 255, 255, 0.05) 0%)`;
            critiqueText.textContent = `"No operational milestones established. Temporal calibration is currently running at base index."`;
            return;
        }

        const pct = Math.round((achieved / total) * 100);
        radialPercentage.textContent = `${pct}%`;
        radialPanel.style.background = `radial-gradient(closest-side, var(--bg-deep) 79%, transparent 80% 100%), conic-gradient(var(--accent) ${pct}%, rgba(255, 255, 255, 0.05) ${pct}% 100%)`;

        let critique = "";
        if (pct === 0) {
            critique = `"No milestones achieved. Growth matrix is currently idle. Time to log some early habits."`;
        } else if (pct < 50) {
            critique = `"Temporal growth link is stabilizing. Keep hitting those 1 Year operational habits to compound long-term output."`;
        } else if (pct < 100) {
            critique = `"High chronological alignment. Your Future Self reports significant timeline corrections matching current growth velocity."`;
        } else {
            critique = `"Optimal timeline calibration achieved! Absolute legacy projection has synchronized with your daily operational choices."`;
        }

        critiqueText.textContent = critique;
    }

    if (addGoalForm) {
        addGoalForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const payload = {
                title: document.getElementById('goal-title').value.trim(),
                targetTime: document.getElementById('goal-target-time').value,
                category: document.getElementById('goal-category').value
            };

            try {
                const res = await fetch('/api/goals', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                if (res.ok) {
                    addGoalForm.reset();
                    loadGoals();
                }
            } catch (err) {
                console.error("Error calibrating milestone goal:", err);
            }
        });
    }

});
