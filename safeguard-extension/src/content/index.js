const scanned = new WeakMap();
let flagged = 0;
const blur = 'safeguard-blur';
const style = document.createElement('style');
style.textContent = '.safeguard-blur { filter: blur(20px) !important; }';
(document.head || document.documentElement).appendChild(style);

function scan(img) {
    if (!(img instanceof HTMLImageElement) || !img.complete) return;
    const url = img.currentSrc || img.src;
    if (!url || scanned.get(img) === url) return;
    scanned.set(img, url);
    img.classList.remove(blur);
    if (img.naturalWidth < 50 || img.naturalHeight < 50 || !/^(https?:|data:image\/)/i.test(url)) return;

    img.classList.add(blur);
    chrome.runtime.sendMessage({ type: 'ANALYZE_IMAGE', payload: { url } }, response => {
        const failure = chrome.runtime.lastError;
        if (!img.isConnected || scanned.get(img) !== url || (img.currentSrc || img.src) !== url) return;
        const label = response?.predictions?.[0]?.className;
        if (failure || !label || ['Neutral', 'Drawing'].includes(label)) {
            img.classList.remove(blur);
            return;
        }
        chrome.runtime.sendMessage({
            type: 'LOG_THREAT',
            payload: { domain: location.hostname, timestamp: Date.now(), category: label },
        });
        if (++flagged === 4) location.assign(chrome.runtime.getURL('src/blocked.html'));
    });
}

// Capture load events for lazy images and responsive source changes.
document.addEventListener('load', event => scan(event.target), true);
new MutationObserver(records => {
    for (const record of records) {
        for (const node of record.addedNodes) {
            if (node instanceof HTMLImageElement) scan(node);
            else node.querySelectorAll?.('img').forEach(scan);
        }
    }
}).observe(document, { childList: true, subtree: true });
document.querySelectorAll('img').forEach(scan);
