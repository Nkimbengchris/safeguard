console.log('SafeGuard AI: Shield Active');

// Inject CSS safely
function injectStyles() {
    if (document.head) {
        const style = document.createElement('style');
        style.textContent = `
      .safeguard-blur {
        filter: blur(20px) !important;
        transition: filter 0.5s ease;
      }
      .safeguard-processed {
        /* Marker class */
      }
    `;
        document.head.appendChild(style);
    } else {
        // Retry if head is not ready
        requestAnimationFrame(injectStyles);
    }
}

injectStyles();

// Analyze Image Function
function analyzeImage(img) {
    if (img.classList.contains('safeguard-processed')) return;

    // Skip small images (icons, tracking pixels)
    if (img.width < 50 || img.height < 50) return;

    // 1. Optimistic Blur & Debug Border
    img.classList.add('safeguard-blur');
    img.classList.add('safeguard-processed');
    // DEBUG: Show red border to prove we found the image
    img.style.border = "2px solid red";

    // 2. Send to Background for AI Analysis
    chrome.runtime.sendMessage({
        type: 'ANALYZE_IMAGE',
        payload: { url: img.src }
    }, (response) => {
        if (response && response.predictions) {
            const topPrediction = response.predictions[0];
            console.log(`SafeGuard: ${topPrediction.className} (${Math.round(topPrediction.probability * 100)}%) - ${img.src.substring(0, 30)}...`);

            // 3. Decision Logic
            const isSafe = ['Neutral', 'Drawing'].includes(topPrediction.className);

            if (isSafe) {
                img.classList.remove('safeguard-blur');
            } else {
                // Keep blurred and log threat
                console.warn('SafeGuard: Blocked Content', topPrediction);

                // Log to Analytics (Local Storage)
                chrome.runtime.sendMessage({
                    type: 'LOG_THREAT',
                    payload: {
                        domain: window.location.hostname,
                        timestamp: Date.now(),
                        category: topPrediction.className
                    }
                });

                // Redirect Logic: If page has too many threats, redirect.
                // We use a global counter (simple implementation)
                window.safeguardThreatCount = (window.safeguardThreatCount || 0) + 1;
                if (window.safeguardThreatCount > 3) {
                    // Redirect to local blocked page
                    // chrome.runtime.sendMessage({ type: 'REDIRECT_BLOCK' }); // Better to handle in background
                    alert("SafeGuard AI: Too much sensitive content. Redirecting for safety.");
                    window.location.href = chrome.runtime.getURL('src/blocked.html');
                }
            }
        } else {
            // On error, unblur to avoid breaking UX (Fail Open)
            console.error('SafeGuard: Analysis Failed', response?.error);
            img.classList.remove('safeguard-blur');
        }
    });
}

// Observer for new images
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
            if (node.nodeName === 'IMG') {
                analyzeImage(node);
            } else if (node.querySelectorAll) {
                node.querySelectorAll('img').forEach(analyzeImage);
            }
        });
    });
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

// Initial Scan
document.querySelectorAll('img').forEach(analyzeImage);
