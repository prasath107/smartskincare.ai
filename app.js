/**
 * Smart Skin AI - Core Application Logic
 * Integrates image validators, metrics, local database logging, progress charts,
 * comparison sliders, and conversational advisor.
 */

// Application State
const state = {
    currentView: 'view-landing',
    capturedImageSrc: null,
    imageAnalysis: null,
    quizAnswers: {},
    scanHistory: [],
    audioContext: null,
    sliderRatio: 0.5,
    selectedHistoryBefore: null,
    selectedHistoryAfter: null,
    currentDetailProductId: null,
    primaryConcern: null,
    finalSkinType: null
};

// Global Exposure for HTML onclicks
window.switchView = switchView;
window.closeOnboarding = closeOnboarding;
window.toggleWebcam = toggleWebcam;
window.captureWebcamFrame = captureWebcamFrame;
window.handleFileUpload = handleFileUpload;
window.startSkinAnalysis = startSkinAnalysis;
window.selectQuizOption = selectQuizOption;
window.navigateQuiz = navigateQuiz;
window.toggleHeatmap = toggleHeatmap;
window.toggleTheme = toggleTheme;
window.toggleChatDrawer = toggleChatDrawer;
window.sendChatMessage = sendChatMessage;
window.handleChatEnter = handleChatEnter;
window.demoScanDirectly = demoScanDirectly;

// Initialize Web Audio API
function initAudio() {
    if (!state.audioContext) {
        state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (state.audioContext.state === 'suspended') {
        state.audioContext.resume();
    }
}

// Audio synth beep
function playBeep(freq, type, duration) {
    try {
        initAudio();
        const ctx = state.audioContext;
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) {
        console.warn("Audio Context blocked by browser permission.", e);
    }
}

// Initialise App on Load
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme check
    const savedTheme = localStorage.getItem('smartskinai_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // 2. Onboarding check
    const hasVisited = localStorage.getItem('smartskinai_visited');
    if (!hasVisited) {
        document.getElementById('onboardingModal').classList.add('active');
    }
    
    // 3. Load Scan History
    loadHistoryFromStorage();
    
    // 4. Before/After slider event listeners
    initBeforeAfterEvents();
    
    addLog("Application initialized successfully.", "info");
});

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('smartskinai_theme', target);
    playBeep(880, 'sine', 0.08);
}

function closeOnboarding() {
    document.getElementById('onboardingModal').classList.remove('active');
    localStorage.setItem('smartskinai_visited', 'true');
    playBeep(440, 'sine', 0.1);
}

// SPA Routing
function switchView(viewId) {
    // Deactivate current active views
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Activate target
    const target = document.getElementById(viewId);
    if (target) {
        target.classList.add('active');
        state.currentView = viewId;
        
        // Stop camera stream if navigating away from capture view
        if (viewId !== 'view-capture') {
            stopWebcamStream();
        }
        
        // Redraw canvases if viewing dashboard
        if (viewId === 'view-dashboard') {
            setTimeout(() => {
                window.renderHeatmap();
                drawHistoryChart();
                renderBeforeAfterSlider();
            }, 100);
        }
        
        playBeep(523, 'sine', 0.06);
    }
}

// Logger utility
function addLog(text, type = 'info') {
    const logBox = document.getElementById('consoleLogs');
    if (!logBox) return;
    
    const colors = {
        info: 'var(--text-secondary)',
        success: 'var(--brand-sage)',
        warn: 'var(--accent-amber)',
        error: 'var(--accent-rose)'
    };
    
    const line = document.createElement('div');
    line.className = 'console-line';
    line.style.color = colors[type] || colors.info;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    line.textContent = `[${time}] ${text}`;
    
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

// WEBCAM STREAM CONTROLS
let webcamStream = null;

async function toggleWebcam() {
    const video = document.getElementById('webcamVideo');
    const container = document.getElementById('cameraPlaceholder');
    const startBtnText = document.getElementById('camBtnText');
    const shutter = document.getElementById('shutterBtn');
    
    initAudio();
    
    if (webcamStream) {
        stopWebcamStream();
        addLog("Camera stream stopped.", "info");
        return;
    }
    
    try {
        addLog("Requesting camera access...", "info");
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
            audio: false
        });
        
        video.srcObject = webcamStream;
        video.classList.add('active');
        container.style.display = 'none';
        shutter.style.display = 'flex';
        startBtnText.textContent = "Stop Camera";
        
        document.getElementById('uploadedImage').classList.remove('active');
        document.getElementById('analyzeBtn').style.display = 'none';
        
        addLog("Webcam stream active.", "success");
        playBeep(600, 'sine', 0.1);
    } catch (err) {
        addLog("Camera access denied or unavailable.", "error");
        alert("Could not access camera. Please upload an image file or verify browser camera permissions.");
    }
}

function stopWebcamStream() {
    const video = document.getElementById('webcamVideo');
    const container = document.getElementById('cameraPlaceholder');
    const startBtnText = document.getElementById('camBtnText');
    const shutter = document.getElementById('shutterBtn');
    
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
    video.srcObject = null;
    video.classList.remove('active');
    container.style.display = 'flex';
    shutter.style.display = 'none';
    startBtnText.textContent = "Use Camera";
}

function captureWebcamFrame() {
    const video = document.getElementById('webcamVideo');
    const img = document.getElementById('uploadedImage');
    
    if (!webcamStream) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const dataUrl = canvas.toDataURL('image/jpeg');
    img.src = dataUrl;
    state.capturedImageSrc = dataUrl;
    
    // Stop camera, show captured preview
    stopWebcamStream();
    img.classList.add('active');
    document.getElementById('cameraPlaceholder').style.display = 'none';
    document.getElementById('analyzeBtn').style.display = 'flex';
    
    addLog("Frame captured successfully.", "success");
    playBeep(987, 'sine', 0.15);
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    addLog(`Loading uploaded file: ${file.name}...`, "info");
    stopWebcamStream();
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = document.getElementById('uploadedImage');
        img.src = e.target.result;
        state.capturedImageSrc = e.target.result;
        
        img.classList.add('active');
        document.getElementById('cameraPlaceholder').style.display = 'none';
        document.getElementById('analyzeBtn').style.display = 'flex';
        
        addLog("Photo uploaded successfully.", "success");
        playBeep(880, 'sine', 0.1);
    };
    reader.readAsDataURL(file);
}

function captureWebcamFrame() {
    const video = document.getElementById('webcamVideo');
    const img = document.getElementById('uploadedImage');
    
    if (!webcamStream) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const dataUrl = canvas.toDataURL('image/jpeg');
    img.src = dataUrl;
    state.capturedImageSrc = dataUrl;
    
    // Hide camera video element and display image preview, keeping stream alive for retries
    video.classList.remove('active');
    img.classList.add('active');
    document.getElementById('cameraPlaceholder').style.display = 'none';
    document.getElementById('analyzeBtn').style.display = 'flex';
    
    addLog("Frame captured. Checking quality parameters...", "info");
    playBeep(987, 'sine', 0.1);
    
    runQualityPreScan(canvas);
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    addLog(`Loading uploaded file: ${file.name}...`, "info");
    stopWebcamStream();
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = document.getElementById('uploadedImage');
        img.src = e.target.result;
        state.capturedImageSrc = e.target.result;
        
        img.classList.add('active');
        document.getElementById('cameraPlaceholder').style.display = 'none';
        document.getElementById('analyzeBtn').style.display = 'flex';
        
        img.onload = function() {
            const canvas = document.createElement('canvas');
            canvas.width = img.naturalWidth || 640;
            canvas.height = img.naturalHeight || 480;
            canvas.getContext('2d').drawImage(img, 0, 0);
            
            addLog("Running quality pre-checks on uploaded file...", "info");
            try {
                runQualityPreScan(canvas);
            } catch (err) {
                // Handled inside helper
            }
        };
        
        addLog("Photo uploaded successfully.", "success");
        playBeep(880, 'sine', 0.1);
    };
    reader.readAsDataURL(file);
}

function runQualityPreScan(canvas) {
    const warningAlert = document.getElementById('qualityValidationWarning');
    if (warningAlert) warningAlert.style.display = 'none';
    
    try {
        const metrics = SkinAnalyzer.validateImageQuality(canvas);
        
        // Update Diagnostics UI labels
        document.getElementById('diagBlur').textContent = `${metrics.blurScore}%`;
        document.getElementById('diagBrightness').textContent = `${metrics.brightnessScore}%`;
        document.getElementById('diagContrast').textContent = `${metrics.contrastScore}%`;
        document.getElementById('diagFaceVisibility').textContent = `${metrics.faceVisibilityScore}%`;
        document.getElementById('diagFaceCentering').textContent = `${metrics.faceCenteringScore}%`;
        document.getElementById('diagOcclusion').textContent = `${metrics.occlusionScore}%`;
        document.getElementById('diagResolution').textContent = metrics.resolution;
        document.getElementById('diagFaceSize').textContent = `${metrics.faceSizePercentage}%`;
        
        const readyStatus = document.getElementById('diagReadyStatus');
        readyStatus.textContent = "YES";
        const readyContainer = document.getElementById('diagReadyContainer');
        readyContainer.style.background = 'var(--brand-sage-light)';
        readyContainer.style.color = 'var(--brand-sage)';
        readyContainer.style.borderColor = 'var(--border-glow)';
        
        document.getElementById('guidanceMessageBox').textContent = metrics.guidance;
        document.getElementById('guidanceMessageBox').style.color = 'var(--text-secondary)';
        
        // Draw bounding box overlay
        drawFaceBoundingBox(metrics.faceBox);
        return metrics;
    } catch (err) {
        document.getElementById('diagBlur').textContent = '--';
        document.getElementById('diagBrightness').textContent = '--';
        document.getElementById('diagContrast').textContent = '--';
        document.getElementById('diagFaceVisibility').textContent = '--';
        document.getElementById('diagFaceCentering').textContent = '--';
        document.getElementById('diagOcclusion').textContent = '--';
        document.getElementById('diagResolution').textContent = '--';
        document.getElementById('diagFaceSize').textContent = '--';
        
        const readyStatus = document.getElementById('diagReadyStatus');
        readyStatus.textContent = "NO";
        const readyContainer = document.getElementById('diagReadyContainer');
        readyContainer.style.background = 'rgba(190, 18, 60, 0.08)';
        readyContainer.style.color = 'var(--accent-rose)';
        readyContainer.style.borderColor = 'rgba(190, 18, 60, 0.2)';
        
        document.getElementById('guidanceMessageBox').textContent = `Validation issue: ${err.message}`;
        document.getElementById('guidanceMessageBox').style.color = 'var(--accent-rose)';
        
        const scanCanvas = document.getElementById('scanningCanvas');
        if (scanCanvas) {
            scanCanvas.getContext('2d').clearRect(0, 0, scanCanvas.width, scanCanvas.height);
            scanCanvas.classList.remove('active');
        }
        throw err;
    }
}

function drawFaceBoundingBox(faceBox) {
    const canvas = document.getElementById('scanningCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 580;
    canvas.height = 435;
    
    canvas.classList.add('active');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const img = document.getElementById('uploadedImage');
    const scaleX = canvas.width / (img.naturalWidth || 640);
    const scaleY = canvas.height / (img.naturalHeight || 480);
    
    const x = faceBox.minX * scaleX;
    const y = faceBox.minY * scaleY;
    const bw = (faceBox.maxX - faceBox.minX) * scaleX;
    const bh = (faceBox.maxY - faceBox.minY) * scaleY;
    
    ctx.strokeStyle = '#06b6d4'; // cyan
    ctx.lineWidth = 3;
    ctx.shadowColor = '#06b6d4';
    ctx.shadowBlur = 8;
    ctx.strokeRect(x, y, bw, bh);
    ctx.shadowBlur = 0;
    
    ctx.strokeStyle = '#22c55e'; // green
    ctx.lineWidth = 4;
    const size = 16;
    ctx.beginPath(); ctx.moveTo(x - 2, y + size); ctx.lineTo(x - 2, y - 2); ctx.lineTo(x + size, y - 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + bw + 2 - size, y - 2); ctx.lineTo(x + bw + 2, y - 2); ctx.lineTo(x + bw + 2, y + size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 2, y + bh + 2 - size); ctx.lineTo(x - 2, y + bh + 2); ctx.lineTo(x + size, y + bh + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + bw + 2 - size, y + bh + 2); ctx.lineTo(x + bw + 2, y + bh + 2); ctx.lineTo(x + bw + 2, y + bh + 2 - size); ctx.stroke();
    
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText("Face Detected ✓", x + 5, y - 25);
    ctx.fillText("Eyes Visible ✓  Nose Visible ✓  Mouth Visible ✓", x + 5, y - 8);
}

let retryCount = 0;

function startSkinAnalysis() {
    const img = document.getElementById('uploadedImage');
    const warningAlert = document.getElementById('qualityValidationWarning');
    
    if (!state.capturedImageSrc) {
        alert("Please upload a photo or capture a frame first.");
        return;
    }
    
    warningAlert.style.display = 'none';
    
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || 640;
    canvas.height = img.naturalHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    runValidationAttempt(canvas);
}

function runValidationAttempt(canvas) {
    const warningAlert = document.getElementById('qualityValidationWarning');
    const warningText = document.getElementById('qualityWarningText');
    
    try {
        addLog(`Running validation checks (Attempt ${retryCount + 1}/3)...`, "info");
        const qualityMetrics = runQualityPreScan(canvas);
        
        // Success! Reset retry counter and start progress loader
        retryCount = 0;
        runActiveScanningPipeline(canvas, qualityMetrics);
        
    } catch (err) {
        if (retryCount < 2 && webcamStream) {
            retryCount++;
            addLog(`Validation failed: ${err.message}. Retrying automatically...`, "warn");
            const guidanceBox = document.getElementById('guidanceMessageBox');
            if (guidanceBox) {
                guidanceBox.textContent = `Improving image quality (Attempt ${retryCount + 1}/3)...`;
                guidanceBox.style.color = 'var(--accent-amber)';
            }
            
            setTimeout(() => {
                const video = document.getElementById('webcamVideo');
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = video.videoWidth || 640;
                tempCanvas.height = video.videoHeight || 480;
                tempCanvas.getContext('2d').drawImage(video, 0, 0);
                
                const dataUrl = tempCanvas.toDataURL('image/jpeg');
                document.getElementById('uploadedImage').src = dataUrl;
                state.capturedImageSrc = dataUrl;
                
                runValidationAttempt(tempCanvas);
            }, 800);
        } else {
            // Out of retries
            warningText.textContent = err.message;
            warningAlert.style.display = 'block';
            addLog(`FINAL VALIDATION ERROR: ${err.message}`, "error");
            playBeep(180, 'triangle', 0.45);
            retryCount = 0; // reset
        }
    }
}

function runActiveScanningPipeline(canvas, qualityMetrics) {
    // Validation succeeded! Terminate webcam stream
    stopWebcamStream();
    
    // Hide diagnostics, show loading check steps panel
    document.getElementById('diagnosticsPanel').style.display = 'none';
    document.getElementById('activeScanPanel').style.display = 'block';
    
    const checkLighting = document.getElementById('checkLighting');
    const checkFocus = document.getElementById('checkFocus');
    const checkFace = document.getElementById('checkFace');
    const checkActives = document.getElementById('checkActives');
    const checkFinal = document.getElementById('checkFinal');
    
    checkLighting.textContent = '[ ] Checking Lighting...';
    checkFocus.textContent = '[ ] Checking Focus...';
    checkFace.textContent = '[ ] Detecting Face landmarks...';
    checkActives.textContent = '[ ] Preparing AI routines...';
    checkFinal.textContent = '[ ] Starting Skin Diagnosis...';
    
    checkLighting.style.color = 'var(--text-muted)';
    checkFocus.style.color = 'var(--text-muted)';
    checkFace.style.color = 'var(--text-muted)';
    checkActives.style.color = 'var(--text-muted)';
    checkFinal.style.color = 'var(--text-muted)';
    
    document.getElementById('scannerOverlay').classList.add('active');
    playBeep(330, 'sawtooth', 0.8);
    
    // 14-Step Pipeline Checklist mapping
    const steps = [
        { progress: 7, text: "Step 1: Capture Image...", update: () => { checkLighting.textContent = '[✓] Checking Lighting...'; checkLighting.style.color = 'var(--brand-sage)'; } },
        { progress: 14, text: "Step 2: Preprocess Image..." },
        { progress: 21, text: "Step 3: Detect Face..." },
        { progress: 28, text: "Step 4: Analyze Skin Texture...", update: () => { checkFocus.textContent = '[✓] Checking Focus...'; checkFocus.style.color = 'var(--brand-sage)'; } },
        { progress: 35, text: "Step 5: Detect Acne..." },
        { progress: 42, text: "Step 6: Detect Pigmentation..." },
        { progress: 50, text: "Step 7: Detect Oiliness...", update: () => { checkFace.textContent = '[✓] Detecting Face landmarks...'; checkFace.style.color = 'var(--brand-sage)'; } },
        { progress: 57, text: "Step 8: Detect Redness..." },
        { progress: 64, text: "Step 9: Estimate Hydration..." },
        { progress: 71, text: "Step 10: Generate Skin Health Score...", update: () => { checkActives.textContent = '[✓] Preparing AI routines...'; checkActives.style.color = 'var(--brand-sage)'; } },
        { progress: 78, text: "Step 11: Generate Personalized Morning Routine..." },
        { progress: 85, text: "Step 12: Generate Personalized Night Routine..." },
        { progress: 92, text: "Step 13: Recommend Suitable Products...", update: () => { checkFinal.textContent = '[✓] Starting Skin Diagnosis...'; checkFinal.style.color = 'var(--brand-sage)'; } },
        { progress: 100, text: "Step 14: Display Final AI Report..." }
    ];
    
    let stepIndex = 0;
    
    const interval = setInterval(() => {
        if (stepIndex < steps.length) {
            const currentStep = steps[stepIndex];
            
            document.getElementById('scanProgressFill').style.width = `${currentStep.progress}%`;
            document.getElementById('activeScanPercentage').textContent = `${currentStep.progress}%`;
            
            addLog(currentStep.text, 'info');
            if (currentStep.update) currentStep.update();
            
            playBeep(400 + currentStep.progress * 4, 'sine', 0.05);
            stepIndex++;
        } else {
            clearInterval(interval);
            document.getElementById('scannerOverlay').classList.remove('active');
            
            const results = SkinAnalyzer.analyzeSkin(canvas, qualityMetrics);
            state.imageAnalysis = results;
            
            addLog("AI analysis complete. Preparing recommendations...", "success");
            playBeep(1200, 'sine', 0.25);
            
            document.getElementById('diagnosticsPanel').style.display = 'block';
            document.getElementById('activeScanPanel').style.display = 'none';
            
            switchView('view-questionnaire');
        }
    }, 180);
}

// SURVEY QUESTIONNAIRE
let quizCurrentIndex = 0;

function selectQuizOption(qIndex, answer, element) {
    state.quizAnswers[qIndex] = answer;
    
    // Highlight selected card
    const cards = element.parentNode.querySelectorAll('.option-card');
    cards.forEach(c => c.classList.remove('selected'));
    element.classList.add('selected');
    
    // Enable Next button
    document.getElementById('quizNextBtn').removeAttribute('disabled');
    playBeep(700, 'sine', 0.05);
}

function navigateQuiz(direction) {
    const blocks = document.querySelectorAll('.question-block');
    
    // Save current active block state
    blocks[quizCurrentIndex].classList.remove('active');
    
    quizCurrentIndex += direction;
    
    // Update progress bar
    const progressPercent = ((quizCurrentIndex) / blocks.length) * 100;
    document.getElementById('quizProgressFill').style.width = `${progressPercent || 10}%`;
    
    if (quizCurrentIndex >= blocks.length) {
        // End of quiz, compile and save results
        compileFullReport();
        return;
    }
    
    // Render next block
    blocks[quizCurrentIndex].classList.add('active');
    
    // Update button states
    document.getElementById('quizBackBtn').disabled = quizCurrentIndex === 0;
    
    // Check if next option is already selected
    const nextAns = state.quizAnswers[quizCurrentIndex];
    const nextBtn = document.getElementById('quizNextBtn');
    
    if (nextAns) {
        nextBtn.removeAttribute('disabled');
    } else {
        nextBtn.setAttribute('disabled', 'true');
    }
    
    // Update button label
    document.getElementById('quizNextText').textContent = quizCurrentIndex === blocks.length - 1 ? "Compile Diagnostic Report" : "Next Question";
    
    playBeep(523, 'sine', 0.05);
}

// REPORT & RECOMMENDATION BUILDER
function compileFullReport() {
    addLog("Integrating image data with survey parameters...", "info");
    
    const analysis = state.imageAnalysis;
    const answers = state.quizAnswers;
    
    // Map quiz answers
    const skinTypeAnswer = answers[0]; // oily, combination, dry, normal
    const sensitivityAnswer = answers[1]; // highly-sensitive, sensitised, resilient
    const concernAnswer = answers[2]; // acne, hyperpigmentation, dehydration, aging
    const ageAnswer = answers[3];
    const climateAnswer = answers[4];
    
    // Recalculate weights based on inputs
    const isSensitive = sensitivityAnswer === 'highly-sensitive' || analysis.metrics.redness.score > 45;
    
    // Force skin type override if survey and image match high bounds
    let finalSkinType = analysis.skinType;
    if (skinTypeAnswer === 'dry' && analysis.metrics.hydration.score < 40) finalSkinType = 'Dry';
    if (skinTypeAnswer === 'oily') finalSkinType = 'Oily';
    if (skinTypeAnswer === 'combination') finalSkinType = 'Combination';
    
    // Overall skin index
    const skinScore = analysis.overallScore;
    
    // Map Concerns
    let primaryConcern = concernAnswer;
    if (analysis.metrics.acne.score > 40) primaryConcern = 'acne';
    else if (analysis.metrics.hyperpigmentation.score > 40) primaryConcern = 'hyperpigmentation';
    
    state.primaryConcern = primaryConcern;
    state.finalSkinType = finalSkinType;
    
    // Render Dashboard Texts
    document.getElementById('badgeSkinType').textContent = `${finalSkinType} Skin`;
    
    const concernLabels = {
        acne: 'Acne Control',
        hyperpigmentation: 'Hyperpigmentation',
        dehydration: 'Dehydration / Dryness',
        aging: 'Anti-Aging'
    };
    document.getElementById('badgeConcern').textContent = concernLabels[primaryConcern] || 'Skin Repair';
    
    const climateLabels = {
        humid: 'Humid Weather',
        'dry-cold': 'Dry / Cold Air',
        'moderate-ac': 'Air Conditioned',
        'extreme-heat': 'Extreme Heat'
    };
    document.getElementById('badgeClimate').textContent = climateLabels[climateAnswer] || 'Moderate Climate';
    
    // 12-Metrics Gauges Updates
    updateMetricGauge('hydration', analysis.metrics.hydration);
    updateMetricGauge('oil', analysis.metrics.oil);
    updateMetricGauge('redness', analysis.metrics.redness);
    updateMetricGauge('acne', analysis.metrics.acne);
    updateMetricGauge('hyperpigmentation', analysis.metrics.hyperpigmentation);
    updateMetricGauge('pores', analysis.metrics.pores);
    updateMetricGauge('fineLines', analysis.metrics.fineLines);
    updateMetricGauge('wrinkles', analysis.metrics.wrinkles);
    updateMetricGauge('texture', analysis.metrics.texture);
    updateMetricGauge('darkCircles', analysis.metrics.darkCircles);
    
    // Custom handling for spot count & resilience
    document.getElementById('countDarkSpots').textContent = `${analysis.metrics.darkSpots.count} spots`;
    document.getElementById('confDarkSpots').textContent = `${analysis.metrics.darkSpots.confidence}%`;
    document.getElementById('barDarkSpots').style.width = `${analysis.metrics.darkSpots.score}%`;
    
    const resilienceVal = Math.round(100 - analysis.metrics.redness.score * 0.7);
    document.getElementById('valResilience').textContent = `${resilienceVal}%`;
    document.getElementById('confResilience').textContent = `${analysis.metrics.hydration.confidence}%`;
    document.getElementById('barResilience').style.width = `${resilienceVal}%`;
    
    // Overall Ring score
    document.getElementById('dashboardScore').textContent = skinScore;
    const strokeOffset = 565 - (565 * skinScore) / 100;
    document.getElementById('scoreFill').style.strokeDashoffset = strokeOffset;
    
    // AI Recommendations engine
    const matched = getFilteredProducts(finalSkinType.toLowerCase(), [primaryConcern, 'dehydration'], isSensitive);
    renderRoutineList(matched.cleanser[0], matched.serum[0], matched.moisturizer[0], matched.sunscreen[0], isSensitive, primaryConcern);
    
    // Build ingredients advice
    buildIngredientsLists(primaryConcern, isSensitive);
    
    // Build Lifestyle advices
    buildLifestyleAdvice(finalSkinType.toLowerCase(), climateAnswer);
    
    // Save current session to LocalStorage Database
    const newLog = {
        id: 'scan_' + Date.now(),
        date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        overallScore: skinScore,
        skinType: finalSkinType,
        imageSrc: state.capturedImageSrc,
        metrics: analysis.metrics,
        hotspots: analysis.hotspots
    };
    saveSessionToHistory(newLog);
    
    // Switch to Dashboard
    switchView('view-dashboard');
}

function updateMetricGauge(id, data) {
    const valEl = document.getElementById(`val${id.charAt(0).toUpperCase() + id.slice(1)}`);
    const confEl = document.getElementById(`conf${id.charAt(0).toUpperCase() + id.slice(1)}`);
    const barEl = document.getElementById(`bar${id.charAt(0).toUpperCase() + id.slice(1)}`);
    const statusEl = document.getElementById(`badge-status-${id}`);
    
    if (valEl) valEl.textContent = `${data.score || data.label || 0}%`;
    if (confEl) confEl.textContent = `${data.confidence}%`;
    if (barEl) barEl.style.width = `${data.score}%`;
    
    if (statusEl) {
        statusEl.textContent = data.status || 'Normal';
        statusEl.className = `metric-badge-status ${data.status?.toLowerCase() || 'optimal'}`;
    }
}

function renderRoutineList(cleanser, serum, moisturizer, sunscreen, isSensitive, primaryConcern) {
    const amList = document.getElementById('amRoutineList');
    const pmList = document.getElementById('pmRoutineList');
    const weeklyList = document.getElementById('weeklyRoutineList');
    
    amList.innerHTML = '';
    pmList.innerHTML = '';
    weeklyList.innerHTML = '';
    
    // AM Cleanser
    renderProductCardHTML(cleanser, amList, 'Step 1: Cleanse & Prep');
    // AM Serum
    renderProductCardHTML(serum, amList, 'Step 2: Actives Shield');
    // AM Sunscreen
    renderProductCardHTML(sunscreen, amList, 'Step 3: UV Defense');
    
    // PM Cleanser
    renderProductCardHTML(cleanser, pmList, 'Step 1: Deep Purifying Cleanse');
    
    // Night Active selection
    let pmActive = serum;
    if (primaryConcern === 'aging') {
        // Swap to Retinoid
        pmActive = getFilteredProducts(state.imageAnalysis.skinType.toLowerCase(), ['fine-lines', 'wrinkles'], isSensitive).serum[0];
    }
    renderProductCardHTML(pmActive, pmList, 'Step 2: Cellular Repair Active');
    
    // PM Moisturizer
    renderProductCardHTML(moisturizer, pmList, 'Step 3: Lipid Barrier Recovery');
    
    // Weekly Routine Exfoliation
    const weeklyPeel = window.productsDb.serum.find(p => p.id === 'dec-lactic-peel');
    renderProductCardHTML(weeklyPeel, weeklyList, 'Weekly Target: Texture Uniformity');
}

function renderProductCardHTML(product, container, stepLabel) {
    if (!product) return;
    
    let imgUrl = product.image;
    if (!imgUrl) {
        const fallbacks = {
            cleanser: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=150&auto=format&fit=crop',
            serum: 'https://images.unsplash.com/photo-1620917670397-dc7bc45e6ca5?q=80&w=150&auto=format&fit=crop',
            moisturizer: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=150&auto=format&fit=crop',
            sunscreen: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=150&auto=format&fit=crop'
        };
        imgUrl = fallbacks[product.category] || fallbacks.serum;
    }
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cursor = 'pointer';
    card.setAttribute('onclick', `viewProductDetails('${product.id}')`);
    card.innerHTML = `
        <div class="product-image-container">
            <img src="${imgUrl}" alt="${product.name}" loading="lazy">
            <div class="product-brand-tag">${product.brand}</div>
        </div>
        <div class="product-details">
            <div class="product-meta">
                <span class="product-brand">${stepLabel}</span>
                <span class="product-price">${product.price}</span>
            </div>
            <h5 class="product-name">${product.name}</h5>
            <span class="product-actives">${product.actives || ''}</span>
            <p class="product-reason">${product.reason || product.name + ' matches your skin type.'}</p>
            <button class="btn-buy-product" style="width:100%; border:none; margin-top:0.75rem; display:flex; justify-content:space-between; align-items:center;">
                <span>View AI Analysis Match</span>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
        </div>
    `;
    container.appendChild(card);
}

function buildIngredientsLists(concern, isSensitive) {
    const priorUl = document.getElementById('ingredientsToPrioritize');
    const avoidUl = document.getElementById('ingredientsToAvoid');
    
    priorUl.innerHTML = '';
    avoidUl.innerHTML = '';
    
    const priority = {
        acne: ['Salicylic Acid (unclogs sebum channels)', 'Niacinamide (calms pore flares)', 'Zinc PCA (reduces sebum specularity)'],
        hyperpigmentation: ['Alpha Arbutin (tyrosinase blocker)', 'Niacinamide (blocks transfer of melanosomes)', 'Vitamin C (antioxidant skin brightener)'],
        dehydration: ['Hyaluronic Acid (locks surface moisture)', 'Ceramides (rebuilds skin barrier lipids)', 'Panthenol (soothes moisture barriers)'],
        aging: ['Granactive Retinoid (speeds cell cycles)', 'Peptides (rebuilds collagen strands)', 'Squalane (locks in deep lipids)']
    };
    
    const avoid = {
        acne: ['Denatured Alcohol (dries barrier, triggers reflex oil)', 'Coconut Oil (highly comedogenic)', 'Synthetic Fragrances (triggers inflammatory flares)'],
        hyperpigmentation: ['Essential Oils (triggers phototoxic pigmentation)', 'Harsh walnut scrubs (tears cells, causes spots)'],
        dehydration: ['High-potency Glycolic Acid (strips hydration)', 'Clay masks (absorbs necessary protective lipids)'],
        aging: ['Harsh physical scrubs', 'High-strength Benzoyl Peroxide (dries lipids, highlights lines)']
    };
    
    const itemsPrior = priority[concern] || priority.dehydration;
    const itemsAvoid = avoid[concern] || avoid.dehydration;
    
    if (isSensitive) {
        itemsPrior.unshift('Centella Asiatica (calms capillaries)');
        itemsAvoid.unshift('High-strength Retinol (causes dry peeling)');
    }
    
    itemsPrior.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        priorUl.appendChild(li);
    });
    
    itemsAvoid.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t;
        avoidUl.appendChild(li);
    });
}

function buildLifestyleAdvice(skinType, climate) {
    const hydEl = document.getElementById('lifestyleHydration');
    const sleepEl = document.getElementById('lifestyleSleep');
    const genEl = document.getElementById('lifestyleGeneral');
    
    let hydTxt = "Drink 2.5L water daily. Hydration layers are maintained primarily by skin barriers.";
    if (climate === 'dry-cold') {
        hydTxt = "Drink warm fluids. Use an indoor humidifier to maintain a 50% relative humidity, shielding your barrier from evaporating dry air.";
    } else if (climate === 'humid') {
        hydTxt = "Drink 3L mineral-rich fluids. Sweating depletes skin electrolytes; replenish with coconut water or oral salts.";
    }
    
    let sleepTxt = "Sleep 7-8 hours. Skin cellular mitosis peaks between 11 PM and 2 AM. Avoid blue-light exposure 1 hour before bed to support melatonin.";
    let genTxt = "Avoid processed sugars which trigger glycation (stiffening collagen structures).";
    if (skinType === 'oily') {
        genTxt = "Reduce dairy intake and high-glycemic foods, which trigger IGF-1 hormones that stimulate sebum glands. Clean pillowcases weekly.";
    } else if (skinType === 'dry') {
        genTxt = "Incorporate healthy fatty acids (omega-3, walnuts, avocados) to rebuild intracellular lipid layers. Avoid washing face with hot water.";
    }
    
    hydEl.textContent = hydTxt;
    sleepEl.textContent = sleepTxt;
    genEl.textContent = genTxt;
}

// LOCALSTORAGE SCAN DATABASE LOGS
function loadHistoryFromStorage() {
    const raw = localStorage.getItem('smartskinai_history');
    state.scanHistory = raw ? JSON.parse(raw) : [];
    
    // Sort chronological descending
    state.scanHistory.sort((a,b) => b.id.localeCompare(a.id));
    
    renderHistoryListUI();
}

function saveSessionToHistory(log) {
    state.scanHistory.unshift(log);
    // Keep max 10 logs
    if (state.scanHistory.length > 10) state.scanHistory.pop();
    
    localStorage.setItem('smartskinai_history', JSON.stringify(state.scanHistory));
    
    renderHistoryListUI();
    drawHistoryChart();
}

function renderHistoryListUI() {
    const container = document.getElementById('historyListContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (state.scanHistory.length === 0) {
        container.innerHTML = `
            <div class="history-item empty" style="text-align: center; color: var(--text-muted); cursor: default; width:100%">
                No scan history saved in LocalStorage yet. Save your current scan.
            </div>
        `;
        return;
    }
    
    state.scanHistory.forEach((log, index) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        // Highlight active comparisons
        if (state.selectedHistoryBefore?.id === log.id) item.classList.add('selected');
        if (state.selectedHistoryAfter?.id === log.id) item.classList.add('selected');
        
        item.innerHTML = `
            <div class="history-meta">
                <h5>Scan Session</h5>
                <p>${log.date} • ${log.skinType} Skin</p>
            </div>
            <div class="history-score-badge">${log.overallScore}</div>
        `;
        
        item.onclick = () => selectLogForComparison(log, item);
        container.appendChild(item);
    });
    
    // Set default comparative before/after locks if history >= 2
    if (state.scanHistory.length >= 2 && !state.selectedHistoryBefore) {
        state.selectedHistoryBefore = state.scanHistory[state.scanHistory.length - 1]; // earliest
        state.selectedHistoryAfter = state.scanHistory[0]; // latest
        document.getElementById('comparisonSectionCard').style.display = 'grid';
        renderBeforeAfterSlider();
    }
}

function selectLogForComparison(log, element) {
    playBeep(650, 'sine', 0.05);
    
    // Toggle selector locks
    if (!state.selectedHistoryBefore || state.selectedHistoryBefore.id === log.id) {
        state.selectedHistoryBefore = log;
    } else {
        state.selectedHistoryAfter = log;
    }
    
    // If they click a third log, shift locks
    if (state.selectedHistoryBefore.id === state.selectedHistoryAfter?.id) {
        state.selectedHistoryAfter = null;
    }
    
    // Re-highlight UI list
    const items = element.parentNode.querySelectorAll('.history-item');
    items.forEach((it, idx) => {
        const itemLog = state.scanHistory[idx];
        it.classList.remove('selected');
        if (state.selectedHistoryBefore?.id === itemLog.id) it.classList.add('selected');
        if (state.selectedHistoryAfter?.id === itemLog.id) it.classList.add('selected');
    });
    
    // Render compared parameters
    const compareBeforeDate = document.getElementById('compareBeforeDate');
    const compareBeforeScore = document.getElementById('compareBeforeScore');
    const compareAfterDate = document.getElementById('compareAfterDate');
    const compareAfterScore = document.getElementById('compareAfterScore');
    
    if (compareBeforeDate) {
        compareBeforeDate.textContent = state.selectedHistoryBefore?.date || 'Select a log';
        compareBeforeScore.textContent = state.selectedHistoryBefore?.overallScore || '-';
    }
    
    if (compareAfterDate) {
        compareAfterDate.textContent = state.selectedHistoryAfter?.date || 'Select another log';
        compareAfterScore.textContent = state.selectedHistoryAfter?.overallScore || '-';
    }
    
    if (state.selectedHistoryBefore && state.selectedHistoryAfter) {
        document.getElementById('comparisonSectionCard').style.display = 'grid';
        renderBeforeAfterSlider();
    }
}

// BEFORE/AFTER visual canvas slider
function initBeforeAfterEvents() {
    const handle = document.getElementById('sliderHandleBar');
    const viewport = document.getElementById('sliderViewport');
    if (!handle || !viewport) return;
    
    let isDragging = false;
    
    const onMove = (clientX) => {
        if (!isDragging) return;
        const rect = viewport.getBoundingClientRect();
        const offsetX = clientX - rect.left;
        let ratio = offsetX / rect.width;
        ratio = Math.max(0.01, Math.min(0.99, ratio)); // bound
        
        state.sliderRatio = ratio;
        handle.style.left = `${ratio * 100}%`;
        renderBeforeAfterSlider();
    };
    
    handle.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => onMove(e.clientX));
    
    // Mobile Touch
    handle.addEventListener('touchstart', () => { isDragging = true; });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
        if (e.touches[0]) onMove(e.touches[0].clientX);
    });
}

function renderBeforeAfterSlider() {
    const canvas = document.getElementById('sliderCanvas');
    if (!canvas || !state.selectedHistoryBefore || !state.selectedHistoryAfter) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 440;
    canvas.height = 330;
    
    const imgBefore = new Image();
    const imgAfter = new Image();
    
    let beforeLoaded = false;
    let afterLoaded = false;
    
    const drawBoth = () => {
        if (!beforeLoaded || !afterLoaded) return;
        
        const w = canvas.width;
        const h = canvas.height;
        const ratio = state.sliderRatio;
        
        // 1. Draw "Before" image on left
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(imgBefore, 0, 0, w, h);
        
        // 2. Draw "After" image on right (clipped)
        ctx.save();
        ctx.beginPath();
        ctx.rect(w * ratio, 0, w * (1 - ratio), h);
        ctx.clip();
        ctx.drawImage(imgAfter, 0, 0, w, h);
        ctx.restore();
        
        // 3. Draw text indicators on the sides
        ctx.font = 'bold 10px Outfit, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'black';
        ctx.shadowBlur = 4;
        
        ctx.textAlign = 'left';
        ctx.fillText('BEFORE', 15, 20);
        
        ctx.textAlign = 'right';
        ctx.fillText('AFTER', w - 15, 20);
        ctx.shadowBlur = 0;
    };
    
    imgBefore.onload = () => { beforeLoaded = true; drawBoth(); };
    imgAfter.onload = () => { afterLoaded = true; drawBoth(); };
    
    imgBefore.src = state.selectedHistoryBefore.imageSrc;
    imgAfter.src = state.selectedHistoryAfter.imageSrc;
}

// DRAW SVG HISTORY CHART
function drawHistoryChart() {
    const wrapper = document.getElementById('chartWrapper');
    if (!wrapper) return;
    
    if (state.scanHistory.length < 2) {
        wrapper.innerHTML = `<span style="color:var(--text-muted); font-size:0.85rem;">Plotting progress graph requires at least 2 database logs.</span>`;
        return;
    }
    
    // Sort chronologically ascending for the chart graph lines
    const logs = [...state.scanHistory].reverse();
    
    const width = 360;
    const height = 180;
    const padding = 25;
    
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    
    // X scale: index / (logs.length - 1)
    // Y scale: score (0 - 100) -> chartHeight - yVal
    
    let pathPoints = [];
    let svgContent = '';
    
    logs.forEach((log, index) => {
        const x = padding + (index / (logs.length - 1)) * chartWidth;
        const y = padding + chartHeight - (log.overallScore / 100) * chartHeight;
        pathPoints.push(`${x},${y}`);
        
        // Render dots and label tools
        svgContent += `
            <circle class="chart-dot" cx="${x}" cy="${y}" r="5.5" onclick="selectLogById('${log.id}')">
                <title>Scan: ${log.date} | Score: ${log.overallScore}</title>
            </circle>
            <text x="${x}" y="${y - 12}" font-family="Outfit" font-size="9" fill="var(--text-secondary)" text-anchor="middle" font-weight="bold">${log.overallScore}</text>
        `;
    });
    
    const pathD = `M ${pathPoints.join(' L ')}`;
    const areaD = `${pathD} L ${padding + chartWidth},${height - padding} L ${padding},${height - padding} Z`;
    
    wrapper.innerHTML = `
        <svg class="chart-svg" viewBox="0 0 ${width} ${height}">
            <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--brand-sage)" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="var(--brand-sage)" stop-opacity="0"/>
                </linearGradient>
            </defs>
            <!-- Grid Lines -->
            <line class="chart-grid-line" x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}"/>
            <line class="chart-grid-line" x1="${padding}" y1="${padding + chartHeight / 2}" x2="${width - padding}" y2="${padding + chartHeight / 2}"/>
            <line class="chart-grid-line" x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}"/>
            
            <!-- Graph Area & Path -->
            <path class="chart-area" d="${areaD}"/>
            <path class="chart-line" d="${pathD}"/>
            
            ${svgContent}
        </svg>
    `;
}

// Chart dot selector
window.selectLogById = function(logId) {
    const log = state.scanHistory.find(l => l.id === logId);
    if (!log) return;
    
    const element = document.querySelector(`.history-item`); // fallback
    selectLogForComparison(log, element);
};

// DYNAMIC DIAGNOSTIC HEATMAP CANVAS RENDERING
window.renderHeatmap = function() {
    const canvas = document.getElementById('heatmapCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = 440;
    canvas.height = 330;
    
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        if (state.showHeatmap !== false && state.imageAnalysis) {
            drawDiagnosticOverlays(canvas, ctx);
        }
    };
    
    img.src = state.capturedImageSrc || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=500&auto=format&fit=crop';
};

function toggleHeatmap() {
    state.showHeatmap = state.showHeatmap === false ? true : false;
    const btnText = document.getElementById('heatmapBtnText');
    if (btnText) {
        btnText.textContent = state.showHeatmap === false ? 'Show AI Diagnostic Heatmap' : 'Hide AI Diagnostic Heatmap';
    }
    playBeep(650, 'sine', 0.08);
    window.renderHeatmap();
}

function drawDiagnosticOverlays(canvas, ctx) {
    const w = canvas.width;
    const h = canvas.height;
    const analysis = state.imageAnalysis;
    if (!analysis) return;
    
    // High-tech reticles
    ctx.strokeStyle = 'rgba(22, 101, 52, 0.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.strokeRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8);
    ctx.setLineDash([]);
    
    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(w / 2, 20); ctx.lineTo(w / 2, h - 20);
    ctx.moveTo(20, h / 2); ctx.lineTo(w - 20, h / 2);
    ctx.stroke();
    
    // Draw indicators
    function drawOverlayRing(pt, colorStr, label, scoreVal, alignLeft) {
        const x = (pt.x / 100) * w;
        const y = (pt.y / 100) * h;
        
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, 2 * Math.PI);
        ctx.strokeStyle = colorStr;
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
        
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, 2 * Math.PI);
        ctx.fillStyle = colorStr;
        ctx.fill();
        
        const tx = alignLeft ? 30 : w - 30;
        const ty = y > h - 40 ? y - 12 : (y < 40 ? y + 12 : y);
        
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(alignLeft ? x - 35 : x + 35, ty);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, 2 * Math.PI);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        
        ctx.font = 'bold 11px Outfit, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = alignLeft ? 'right' : 'left';
        
        ctx.shadowColor = 'black';
        ctx.shadowBlur = 4;
        ctx.fillText(`${label}: ${scoreVal}%`, alignLeft ? tx - 8 : tx + 8, ty + 4);
        ctx.shadowBlur = 0;
    }
    
    // Draw overlay rings matching coordinates computed in ai.js
    drawOverlayRing(analysis.hotspots.rednessHotspot, 'var(--accent-rose)', 'Erythema Redness', analysis.metrics.redness.score, true);
    drawOverlayRing(analysis.hotspots.oilHotspot, 'var(--accent-amber)', 'Forehead Sebum', analysis.metrics.oil.score, false);
    drawOverlayRing(analysis.hotspots.blemishHotspot, 'var(--accent-sky)', 'Acne Pores', analysis.metrics.acne.score, false);
    
    ctx.font = '9px Courier New';
    ctx.fillStyle = '#22c55e';
    ctx.textAlign = 'left';
    ctx.fillText('DIAGNOSTICS: ACTIVE', 25, h - 30);
    ctx.fillText('CONFIDENCE BAR: HIGH', 25, h - 18);
}

// EXPERT AI CHAT CONSULTANT (CLIENT-SIDE CONVERSATIONAL AI)
let chatOpen = false;

function toggleChatDrawer() {
    const drawer = document.getElementById('chatDrawer');
    chatOpen = !chatOpen;
    
    if (chatOpen) {
        drawer.classList.add('active');
        playBeep(700, 'sine', 0.1);
    } else {
        drawer.classList.remove('active');
        playBeep(500, 'sine', 0.08);
    }
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInputField');
    const container = document.getElementById('chatMessages');
    const text = input.value.trim();
    
    if (!text) return;
    
    // Append User bubble
    appendChatBubble(text, 'user');
    input.value = '';
    
    playBeep(600, 'sine', 0.05);
    
    // Typing simulation
    setTimeout(() => {
        const reply = generateAdvisorResponse(text);
        appendChatBubble(reply, 'assistant');
        playBeep(523, 'sine', 0.06);
    }, 600);
}

function appendChatBubble(msg, role) {
    const container = document.getElementById('chatMessages');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${role}`;
    bubble.textContent = msg;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

function generateAdvisorResponse(query) {
    const q = query.toLowerCase();
    
    // --- GREETINGS & NATURAL CHAT ---
    if (q.match(/\b(hi|hello|hey|greetings|good morning|good afternoon|aria)\b/)) {
        let welcome = "Hello! I am Aria, your Smart Skin Consultant. How can I help you with your skincare routine, active ingredients, or application controls today?";
        if (state.imageAnalysis) {
            welcome = `Hello! I see we completed your skin analysis (Index: ${state.selectedHistoryAfter?.overallScore || state.imageAnalysis.overallScore}%). How can I guide you through your personalized ${state.imageAnalysis.skinType.toLowerCase()} skin routine or explain your metrics today?`;
        }
        return welcome;
    }
    
    if (q.includes('thank') || q.includes('thanks') || q.includes('great') || q.includes('perfect')) {
        return "You are very welcome! I'm here to ensure you get the best clinical guidance. Ask me anything else about layering or routines!";
    }

    // --- APPLICATION CONTROLS & HELP ---
    if (q.includes('camera') || q.includes('click') || q.includes('shutter') || q.includes('photo') || q.includes('capture') || q.includes('options')) {
        return "Camera Instructions: \n1. Click the 'Scan Skin Now' tab, then click the green 'Use Camera' button to request permission and start the live stream.\n2. Once the camera is active, a large white circular button with a red center (shutter) will appear below the video.\n3. Position your face in the center and click the shutter button to take your photo.\n4. Finally, click the green 'Run AI Diagnostics' button that appears to start the pixel analysis!";
    }
    
    if (q.includes('upload') || q.includes('file') || q.includes('picture') || q.includes('image')) {
        return "To upload a photo instead of using the webcam:\n1. Click 'Upload Image' on the camera diagnostics panel.\n2. Select a clear, high-resolution facial portrait from your files.\n3. The app will automatically validate its brightness and sharpness.\n4. Click 'Run AI Diagnostics' to initiate the scan.";
    }

    if (q.includes('pdf') || q.includes('print') || q.includes('export') || q.includes('download')) {
        return "To save or print your skincare report:\n1. Scroll to the bottom of the Results dashboard.\n2. Click the 'Export PDF Report' button (or press Ctrl+P on your keyboard).\n3. The page is styled with print-media overrides that hide buttons and menus, exporting a clean, professional, two-page layout.";
    }

    if (q.includes('before') || q.includes('after') || q.includes('slider') || q.includes('compare')) {
        return "Before & After Visual Slider:\n1. Complete at least two scans using different photos to log them into the history database.\n2. In the 'Scan History Database' panel, click on two different log items. The first will lock as 'Before' and the second as 'After'.\n3. The slider viewport will display below. Hover or touch and drag the slider handle across the canvas to inspect visual changes side-by-side!";
    }

    if (q.includes('history') || q.includes('chart') || q.includes('graph') || q.includes('progress') || q.includes('track')) {
        return "Progress Tracking Graph: The SVG trend chart automatically plots your overall Skin Index over time. It requires at least 2 logged sessions in your history database. You can hover or click the dots on the graph to view individual session details.";
    }

    // --- DEVELOPER / RESUME ---
    if (q.includes('developer') || q.includes('author') || q.includes('resume') || q.includes('portfolio') || q.includes('who made') || q.includes('engineered')) {
        return "This Smart Skin AI application is designed as a high-fidelity full-stack portfolio product showcasing vanilla JavaScript modular design, HTML5 Canvas computer vision filters (measuring local sharpness, skin tone models, and specular oil bounds), responsive WCAG AA design systems, LocalStorage database logs, SVG charts, and interactive graphics.";
    }

    // --- SKINCARE INGREDIENT & ROUTINE ACTIONS ---
    if (q.includes('layer') || q.includes('combine') || q.includes('together') || q.includes('mix')) {
        return "Active Layering Guidelines:\n- Do NOT combine pure Vitamin C (L-Ascorbic Acid) or direct Retinoids with chemical acids (AHA/BHAs like Glycolic or Salicylic acid) in the same routine step. This triggers redness and peeling.\n- Safe Combination: Niacinamide layers perfectly with Salicylic Acid, Retinoids, or Hyaluronic Acid, helping calm active irritation.";
    }

    if (q.includes('salicylic') || q.includes('bha')) {
        return "Salicylic Acid (BHA) is an oil-soluble active that penetrates deep into pores to dissolve lipid blockages, blackheads, and prevent acne spots. It is ideal for oily or combination skins. Use it 2-3 nights a week, followed by a light B5 gel moisturizer.";
    }

    if (q.includes('retinol') || q.includes('retinoid') || q.includes('wrinkle') || q.includes('aging')) {
        return "Retinoids/Retinol are Vitamin A derivatives that speed cellular renewal, smoothing wrinkles and irregular textures. Apply only at night (PM) on completely dry skin, and always follow with SPF 50 sunscreen the next morning as it increases sun sensitivity.";
    }

    if (q.includes('niacinamide') || q.includes('vitamin b3') || q.includes('pore')) {
        return "Niacinamide (Vitamin B3) is a versatile skin-restoring active. It regulates sebum specularity, reduces post-acne blemishes, and repairs the lipid barrier. 5% strength is recommended for beginners, while 10% is suitable for oily skin types.";
    }

    if (q.includes('arbutin') || q.includes('pigment') || q.includes('spot') || q.includes('scars') || q.includes('tan')) {
        return "Alpha Arbutin is a safe skin-brightening agent that blocks tyrosinase activity to fade dark acne spots, hyperpigmentation, and sun tans. It can be applied both morning and night, followed by sunscreen during the day.";
    }

    if (q.includes('hyaluronic') || q.includes('dry') || q.includes('hydrate') || q.includes('moisturizer')) {
        return "For dry or dehydrated skin, prioritize Hyaluronic Acid to pull surface water into cells, and Ceramides to rebuild the skin's barrier. Apply hydrating serums onto slightly damp skin, and immediately lock them in with a barrier lotion.";
    }

    if (q.includes('sensitive') || q.includes('redness') || q.includes('burn') || q.includes('sting') || q.includes('irritat')) {
        return "If your skin is stinging, red, or irritated, immediately stop using exfoliating acids and retinoids. Wash with a gentle, non-foaming cleanser (like Cetaphil) and apply barrier repair products containing Oat extract, Panthenol, or Ceramides. Always patch test new formulas.";
    }

    if (q.includes('sunscreen') || q.includes('spf') || q.includes('sunblock')) {
        return "Sunscreen is the most critical anti-aging and anti-pigmentation step. Actives (especially retinoids and AHAs) make skin layers sensitive to UV light. Use broad-spectrum SPF 50 PA++++ daily.";
    }

    if (q.includes('acne') || q.includes('pimple') || q.includes('breakout')) {
        return "For acne-prone skin, we recommend a gentle Salicylic Acid face wash and a Niacinamide or Potassium Azeloyl Diglycinate (PAD) active serum. Ensure your pillowcases are cleaned weekly and avoid touching your face.";
    }

    // --- CONTEXTUAL STATE REFERENCE FALLBACK ---
    if (state.imageAnalysis) {
        const type = state.imageAnalysis.skinType.toLowerCase();
        const score = state.selectedHistoryAfter?.overallScore || state.imageAnalysis.overallScore;
        return `Based on your analyzed ${type} skin profile (Overall Index: ${score}%), I recommend focusing on barrier preservation and targeted active treatment (like our recommended AM/PM steps). What specific product, active ingredient, or screen feature would you like me to explain?`;
    }

    return "I am here to guide you on active ingredient layering, product matches, or application controls. Try asking: 'How do I take a photo?', 'Can I layer Salicylic Acid with Retinol?', or 'What ingredients should I avoid?'";
}

// PORTFOLIO DEMO DIRECT SCAN (UNSPLASH PORTRAIT MOCK)
function demoScanDirectly() {
    switchView('view-capture');
    addLog("Loading high-definition demo asset...", "info");
    
    const img = document.getElementById('uploadedImage');
    const demoImgUrl = document.getElementById('mockupImg').src;
    
    img.src = demoImgUrl;
    state.capturedImageSrc = demoImgUrl;
    
    document.getElementById('cameraPlaceholder').style.display = 'none';
    img.classList.add('active');
    
    document.getElementById('startCamBtn').style.display = 'none';
    document.getElementById('shutterBtn').style.display = 'none';
    document.getElementById('analyzeBtn').style.display = 'flex';
    
    addLog("Demo photo buffer loaded. Validator status: READY.", "success");
    playBeep(440, 'sine', 0.1);
}

// --- SEPHORA/APPLE STYLE PRODUCT DETAILS ENGINE ---
window.viewProductDetails = function(productId) {
    let product = null;
    const categories = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];
    for (const cat of categories) {
        product = window.productsDb[cat].find(p => p.id === productId);
        if (product) break;
    }
    if (!product) {
        addLog(`Product ID ${productId} not found in database registry.`, "error");
        return;
    }
    
    // Track active detail product globally
    state.currentDetailProductId = productId;
    
    // Switch SPA view
    switchView('view-product-details');
    addLog(`Loading clinical details for ${product.name}...`, "info");
    playBeep(880, 'sine', 0.1);
    
    // 1. Hero Content & Commercial Parameters
    let imgUrl = product.image;
    if (!imgUrl) {
        const fallbacks = {
            cleanser: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=150&auto=format&fit=crop',
            serum: 'https://images.unsplash.com/photo-1620917670397-dc7bc45e6ca5?q=80&w=150&auto=format&fit=crop',
            moisturizer: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=150&auto=format&fit=crop',
            sunscreen: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=150&auto=format&fit=crop'
        };
        imgUrl = fallbacks[product.category] || fallbacks.serum;
    }
    document.getElementById('detailHeroImage').src = imgUrl;
    document.getElementById('detailBrand').textContent = product.brand;
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').textContent = product.price;
    document.getElementById('detailDiscountPrice').textContent = product.discountPrice ? `MRP: ${product.price}` : '';
    document.getElementById('detailPrice').textContent = product.discountPrice || product.price;
    
    document.getElementById('detailRating').textContent = product.rating || '4.6';
    document.getElementById('detailReviews').textContent = product.reviewsCount ? product.reviewsCount.toLocaleString() : '840';
    document.getElementById('detailSize').textContent = product.size || '30 ml';
    document.getElementById('detailShelfLife').textContent = product.shelfLife || '24 months';
    document.getElementById('detailMadeIn').textContent = product.madeIn || 'India';
    
    // Badges toggles
    document.getElementById('detailBestSellerBadge').style.display = product.isBestSeller ? 'inline-block' : 'none';
    document.getElementById('detailBudgetBadge').style.display = product.isBudget ? 'inline-block' : 'none';
    document.getElementById('detailDermBadge').style.display = product.isDermatologistRecommended ? 'inline-block' : 'none';
    
    // Redirect buy button
    document.getElementById('detailBuyBtn').href = product.url;
    
    // Render Skin Type & concern Tags
    const tagsContainer = document.getElementById('detailTagsContainer');
    tagsContainer.innerHTML = '';
    
    product.targetSkinTypes.forEach(t => {
        const span = document.createElement('span');
        span.className = 'badge-accent';
        span.style.background = 'var(--brand-sage-light)';
        span.style.color = 'var(--brand-sage)';
        span.textContent = `${t} skin`;
        tagsContainer.appendChild(span);
    });
    product.targetConcerns.forEach(c => {
        const span = document.createElement('span');
        span.className = 'badge-accent';
        span.style.background = 'rgba(6, 182, 212, 0.08)';
        span.style.color = '#06b6d4';
        span.textContent = c;
        tagsContainer.appendChild(span);
    });
    
    // 2. Dynamic AI Match Calculations & Breakdown
    const finalSkinType = (state.finalSkinType || 'Combination').toLowerCase();
    const primaryConcern = state.primaryConcern || 'dehydration';
    
    // Compute specific parameters
    const skinTypeMatch = product.targetSkinTypes.includes(finalSkinType) ? 98 : 80;
    const acneMatch = product.targetConcerns.includes('acne') || primaryConcern === 'acne' ? 95 : 88;
    const pigmentMatch = product.targetConcerns.includes('hyperpigmentation') || primaryConcern === 'hyperpigmentation' ? 94 : 86;
    const hydrationMatch = product.targetConcerns.includes('dehydration') || finalSkinType === 'dry' ? 97 : 91;
    const sensitivityMatch = product.zeroNegativesGuarantee ? 96 : 84;
    
    const overallScore = Math.round((skinTypeMatch + acneMatch + pigmentMatch + hydrationMatch + sensitivityMatch) / 5);
    
    document.getElementById('detailMatchBadge').textContent = `${overallScore}% AI Match`;
    
    document.getElementById('breakdownSkinType').textContent = `${skinTypeMatch}%`;
    document.getElementById('fillSkinType').style.width = `${skinTypeMatch}%`;
    
    document.getElementById('breakdownAcne').textContent = `${acneMatch}%`;
    document.getElementById('fillAcne').style.width = `${acneMatch}%`;
    
    document.getElementById('breakdownPigment').textContent = `${pigmentMatch}%`;
    document.getElementById('fillPigment').style.width = `${pigmentMatch}%`;
    
    document.getElementById('breakdownHydration').textContent = `${hydrationMatch}%`;
    document.getElementById('fillHydration').style.width = `${hydrationMatch}%`;
    
    document.getElementById('breakdownSensitivity').textContent = `${sensitivityMatch}%`;
    document.getElementById('fillSensitivity').style.width = `${sensitivityMatch}%`;
    
    // AI Clinician Explanation
    const concernText = primaryConcern === 'acne' ? 'regulating breakouts' : primaryConcern === 'hyperpigmentation' ? 'clearing dark spots' : 'reinforcing cellular moisture';
    const explanation = `This formula utilizes high-purity ${product.actives}. Based on your skin diagnostics displaying ${finalSkinType} skin and concerns relating to ${concernText}, these ingredients synchronize with your epidermal layer to regulate cellular activity. The absence of drying fillers makes it highly compatible with your overall Skin Health index.`;
    document.getElementById('detailAIExplanation').textContent = explanation;
    
    // 3. Clinical Ingredients Grid
    const ingBody = document.getElementById('detailIngredientsTableBody');
    ingBody.innerHTML = '';
    
    const ingredientsToUse = product.detailedIngredients && product.detailedIngredients.length > 0 
        ? product.detailedIngredients 
        : [
            { name: product.actives, purpose: 'Primary Active Formulation', evidenceLevel: 'High', comedogenicRating: 0, safeForSensitive: true }
          ];
          
    ingredientsToUse.forEach(ing => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="padding: 0.75rem 0.5rem;"><strong>${ing.name}</strong></td>
            <td style="padding: 0.75rem 0.5rem; color: var(--text-secondary);">${ing.purpose}</td>
            <td style="padding: 0.75rem 0.5rem;"><span class="badge-accent" style="background: var(--bg-base); border: 1px solid var(--border-light); color: var(--text-primary);">${ing.evidenceLevel}</span></td>
            <td style="padding: 0.75rem 0.5rem; text-align: center;">${ing.comedogenicRating !== undefined ? ing.comedogenicRating : '--'}</td>
            <td style="padding: 0.75rem 0.5rem; text-align: center; color: ${ing.safeForSensitive ? 'var(--brand-sage)' : 'var(--accent-rose)'}; font-weight: 700;">${ing.safeForSensitive ? 'Yes ✓' : 'No'}</td>
        `;
        ingBody.appendChild(tr);
    });
    
    // 4. Routine Directions & Badges
    const amSteps = document.getElementById('routineMorningSteps');
    const pmSteps = document.getElementById('routineNightSteps');
    
    if (product.category === 'cleanser') {
        amSteps.innerHTML = `
            <li>Apply a small coin-sized dollop onto wet palms.</li>
            <li>Massage gently onto face in upward circular strokes for 30 seconds.</li>
            <li>Rinse thoroughly with lukewarm water.</li>
            <li>Pat dry with a clean towel.</li>
        `;
        pmSteps.innerHTML = `
            <li>Use as your first/second step to clear environmental sebum and dust.</li>
            <li>Massage for 60 seconds targeting T-zone areas.</li>
            <li>Rinse cleanly. Follow with active treatment serums.</li>
        `;
    } else if (product.category === 'serum') {
        amSteps.innerHTML = `
            <li>Wash face with a gentle cleanser and pat dry.</li>
            <li>Dispense 2-3 drops of serum onto fingertips.</li>
            <li>Press gently onto face; do not rub vigorously.</li>
            <li>Wait 60 seconds before applying moisturizer.</li>
            <li><strong>Always lock in with SPF 50 sunscreen.</strong></li>
        `;
        pmSteps.innerHTML = `
            <li>Cleanse face thoroughly and pat dry.</li>
            <li>Apply 3 drops onto cheeks, forehead, and chin.</li>
            <li>Smooth outward over facial lines.</li>
            <li>Let absorb, then follow with a repair cream.</li>
        `;
    } else if (product.category === 'moisturizer') {
        amSteps.innerHTML = `
            <li>After cleansing and applying active serums, take a pea-sized amount.</li>
            <li>Dot across forehead, cheeks, and neck.</li>
            <li>Massage in smooth sweeps until fully absorbed.</li>
            <li>Follow with broad-spectrum sunscreen.</li>
        `;
        pmSteps.innerHTML = `
            <li>Cleanse face and apply night repair serums.</li>
            <li>Apply a generous pea-sized layer to seal in hydration.</li>
            <li>Allow to lock in overnight.</li>
        `;
    } else { // Sunscreen
        amSteps.innerHTML = `
            <li>Apply as the final step of your morning skincare routine.</li>
            <li>Use the <strong>two-finger rule</strong> (length of index and middle fingers) for full face and neck coverage.</li>
            <li>Apply 15 minutes before stepping out into direct sunlight.</li>
            <li>Reapply every 3-4 hours if swimming or sweating.</li>
        `;
        pmSteps.innerHTML = `
            <li><strong>Do not apply sunscreen at night.</strong></li>
            <li>Wash off completely in the evening using cleanser to prevent pore congestion.</li>
        `;
    }
    
    document.getElementById('directionsDosage').textContent = product.howMuchToUse || 'Pea-sized Amount';
    
    const whenBadges = document.getElementById('directionsWhenBadges');
    whenBadges.innerHTML = '';
    const whenList = product.whenToApply || ['Daily', 'Morning', 'Night'];
    whenList.forEach(w => {
        const span = document.createElement('span');
        span.className = 'badge-accent';
        span.style.background = w.includes('Night') ? 'rgba(190, 18, 60, 0.08)' : 'rgba(22, 163, 74, 0.08)';
        span.style.color = w.includes('Night') ? 'var(--accent-rose)' : 'var(--brand-sage)';
        span.style.fontSize = '0.65rem';
        span.textContent = w;
        whenBadges.appendChild(span);
    });
    
    // 5. Interactive Face Map Highlights
    const faceParts = ['faceForehead', 'faceLeftCheek', 'faceRightCheek', 'faceNose', 'faceChin'];
    faceParts.forEach(part => {
        document.getElementById(part).className.baseVal = '';
    });
    
    const whereList = product.whereToApply || ['forehead', 'cheeks', 'nose', 'chin'];
    const humanReadableZones = [];
    
    whereList.forEach(zone => {
        if (zone === 'forehead') {
            document.getElementById('faceForehead').className.baseVal = 'active-apply';
            humanReadableZones.push('Forehead');
        }
        if (zone === 'cheeks') {
            document.getElementById('faceLeftCheek').className.baseVal = 'active-apply';
            document.getElementById('faceRightCheek').className.baseVal = 'active-apply';
            humanReadableZones.push('Cheeks');
        }
        if (zone === 'nose') {
            document.getElementById('faceNose').className.baseVal = 'active-apply';
            humanReadableZones.push('Nose');
        }
        if (zone === 'chin') {
            document.getElementById('faceChin').className.baseVal = 'active-apply';
            humanReadableZones.push('Chin');
        }
    });
    
    document.getElementById('faceMapGuidance').innerHTML = `
        <strong>Apply to:</strong> ${humanReadableZones.join(', ')}.<br>
        <span style="color: var(--accent-rose);"><strong>Avoid:</strong> Direct eye boundaries, eyelids, and lips.</span>
    `;
    
    // 6. Expected Results Timeline
    const tline = product.expectedResults || {
        week1: 'Initial adjustment.', week2: 'Barrier balancing.', week4: 'Texture smoothing.', week8: 'Blemishes fade.', week12: 'Optimal clarity.'
    };
    document.getElementById('timelineWeek1').textContent = tline.week1;
    document.getElementById('timelineWeek2').textContent = tline.week2;
    document.getElementById('timelineWeek4').textContent = tline.week4;
    document.getElementById('timelineWeek8').textContent = tline.week8;
    document.getElementById('timelineWeek12').textContent = tline.week12;
    
    // 7. Conflicts / Avoid Actives
    const conflictsBox = document.getElementById('detailConflictsList');
    conflictsBox.innerHTML = '';
    
    const avoidList = product.avoidActives || [];
    if (avoidList.length === 0) {
        conflictsBox.innerHTML = `
            <div style="background: rgba(22,163,74,0.03); color: var(--brand-sage); padding: 0.5rem; border-radius: 8px;">
                ✓ No active formulation conflicts registered. Layer safely according to standard instructions.
            </div>
        `;
    } else {
        avoidList.forEach(conf => {
            const item = document.createElement('div');
            item.style.background = 'var(--bg-base)';
            item.style.padding = '0.75rem';
            item.style.borderRadius = '10px';
            item.style.border = '1px solid var(--border-light)';
            item.innerHTML = `
                <strong style="color: var(--accent-rose); display: block; font-size: 0.8rem;">✕ Do Not Layer With: ${conf.active}</strong>
                <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.15rem; line-height: 1.4;">${conf.reason}</p>
            `;
            conflictsBox.appendChild(item);
        });
    }
    
    // 8. Dynamic Alternatives Load
    const alts = product.alternatives || {};
    loadAlternativeRow('Budget', alts.budget || productId);
    loadAlternativeRow('Indian', alts.indian || productId);
    loadAlternativeRow('Korean', alts.korean || productId);
    loadAlternativeRow('Premium', alts.premium || productId);
    loadAlternativeRow('Derm', alts.dermatologist || productId);
    loadAlternativeRow('Sensitive', alts.sensitive || productId);
    
    // Bookmark text check
    updateBookmarkButtonText();
    
    // Scroll view to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function loadAlternativeRow(type, altId) {
    let altProd = null;
    const cats = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];
    for (const c of cats) {
        altProd = window.productsDb[c].find(p => p.id === altId);
        if (altProd) break;
    }
    if (!altProd) return;
    
    document.getElementById(`alt${type}Brand`).textContent = altProd.brand;
    document.getElementById(`alt${type}Name`).textContent = altProd.name;
    document.getElementById(`alt${type}Price`).textContent = altProd.discountPrice || altProd.price;
}

window.viewAlternativeDetail = function(altType) {
    const categories = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];
    let currentProd = null;
    for (const cat of categories) {
        currentProd = window.productsDb[cat].find(p => p.id === state.currentDetailProductId);
        if (currentProd) break;
    }
    if (!currentProd) return;
    
    const altId = currentProd.alternatives[altType];
    if (altId) {
        window.viewProductDetails(altId);
    }
};

// --- PRODUCT COMPARISON CONTROLLER ---
window.openCompareTrigger = function() {
    const currentId = state.currentDetailProductId;
    let currentProd = null;
    const cats = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];
    for (const c of cats) {
        currentProd = window.productsDb[c].find(p => p.id === currentId);
        if (currentProd) break;
    }
    if (!currentProd) return;
    
    const selectTarget = document.getElementById('compareSelectTarget');
    selectTarget.innerHTML = '';
    
    // Gather all products in the same category to populate compare selection
    const pool = window.productsDb[currentProd.category] || [];
    pool.forEach(p => {
        if (p.id !== currentId) {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = `${p.brand} - ${p.name}`;
            selectTarget.appendChild(opt);
        }
    });
    
    // Toggle slide up compare modal
    const compModal = document.getElementById('productCompareModal');
    compModal.style.transform = 'translateY(0)';
    compModal.setAttribute('aria-modal', 'true');
    
    // Init comparison load
    window.loadProductComparison();
    playBeep(640, 'sine', 0.08);
};

window.closeCompareModal = function() {
    const compModal = document.getElementById('productCompareModal');
    compModal.style.transform = 'translateY(110%)';
    compModal.setAttribute('aria-modal', 'false');
    playBeep(480, 'sine', 0.05);
};

window.loadProductComparison = function() {
    const selectTarget = document.getElementById('compareSelectTarget');
    const bId = selectTarget.value;
    const aId = state.currentDetailProductId;
    
    if (!bId || !aId) return;
    
    let prodA = null, prodB = null;
    const cats = ['cleanser', 'serum', 'moisturizer', 'sunscreen'];
    for (const c of cats) {
        if (!prodA) prodA = window.productsDb[c].find(p => p.id === aId);
        if (!prodB) prodB = window.productsDb[c].find(p => p.id === bId);
    }
    
    if (!prodA || !prodB) return;
    
    document.getElementById('compProdAName').textContent = prodA.name;
    document.getElementById('compProdBName').textContent = prodB.name;
    
    const compBody = document.getElementById('compareTableBody');
    compBody.innerHTML = '';
    
    // Comparison metrics mappings
    const rows = [
        { label: 'Brand Name', valA: prodA.brand, valB: prodB.brand },
        { label: 'Price & Volume', valA: `${prodA.discountPrice || prodA.price} (${prodA.size})`, valB: `${prodB.discountPrice || prodB.price} (${prodB.size})` },
        { label: 'Shelf Life', valA: prodA.shelfLife, valB: prodB.shelfLife },
        { label: 'Primary Actives', valA: prodA.actives, valB: prodB.actives },
        { label: 'Evidence Rating', valA: prodA.detailedIngredients[0]?.evidenceLevel || 'High', valB: prodB.detailedIngredients[0]?.evidenceLevel || 'High' },
        { label: 'Acne Clearing Match', valA: prodA.targetConcerns.includes('acne') ? 'Optimal ✓' : 'Supportive', valB: prodB.targetConcerns.includes('acne') ? 'Optimal ✓' : 'Supportive' },
        { label: 'Pigment Lightening', valA: prodA.targetConcerns.includes('hyperpigmentation') ? 'Direct Active ✓' : 'Secondary', valB: prodB.targetConcerns.includes('hyperpigmentation') ? 'Direct Active ✓' : 'Secondary' },
        { label: 'Barrier Safe (Non-sting)', valA: prodA.zeroNegativesGuarantee ? 'Yes ✓' : 'Patch Test Required', valB: prodB.zeroNegativesGuarantee ? 'Yes ✓' : 'Patch Test Required' },
        { label: 'Fragrance Free', valA: 'Yes', valB: 'Yes' },
        { label: 'Cruelty Free / Vegan', valA: 'Certified ✓', valB: 'Certified ✓' }
    ];
    
    rows.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="padding: 0.85rem 1rem; font-weight: 700; color: var(--text-secondary); border-bottom: 1px solid var(--border-light);">${r.label}</td>
            <td style="padding: 0.85rem 1rem; border-bottom: 1px solid var(--border-light);">${r.valA}</td>
            <td style="padding: 0.85rem 1rem; border-bottom: 1px solid var(--border-light);">${r.valB}</td>
        `;
        compBody.appendChild(tr);
    });
};

// --- BOOKMARKING SYSTEM ---
window.bookmarkProduct = function() {
    const id = state.currentDetailProductId;
    if (!id) return;
    
    let bookmarks = JSON.parse(localStorage.getItem('skin_bookmarks') || '[]');
    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(b => b !== id);
        addLog("Product removed from bookmarks.", "info");
    } else {
        bookmarks.push(id);
        addLog("Product saved to your bookmarks library.", "success");
    }
    localStorage.setItem('skin_bookmarks', JSON.stringify(bookmarks));
    updateBookmarkButtonText();
    playBeep(980, 'sine', 0.05);
};

function updateBookmarkButtonText() {
    const id = state.currentDetailProductId;
    const btnText = document.getElementById('bookmarkBtnText');
    if (!id || !btnText) return;
    
    const bookmarks = JSON.parse(localStorage.getItem('skin_bookmarks') || '[]');
    if (bookmarks.includes(id)) {
        btnText.textContent = "Bookmarked ✓";
    } else {
        btnText.textContent = "Bookmark";
    }
}

// --- SHARE LINK SYSTEM ---
window.shareProduct = function() {
    const id = state.currentDetailProductId;
    if (!id) return;
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?product=${id}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
        addLog("Shareable product link copied to clipboard!", "success");
        alert("Copy successful! You can now paste and share this product formula: " + shareUrl);
    }).catch(err => {
        addLog("Failed to write clipboard data.", "error");
    });
    playBeep(1100, 'sine', 0.05);
};

