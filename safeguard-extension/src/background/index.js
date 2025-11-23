console.log('SafeGuard AI: Background Service Worker Active');

// Create Offscreen Document
async function createOffscreen() {
    if (await chrome.offscreen.hasDocument()) return;
    await chrome.offscreen.createDocument({
        url: 'src/offscreen/offscreen.html',
        reasons: ['BLOBS'],
        justification: 'Run TensorFlow.js for image classification',
    });
}

chrome.runtime.onInstalled.addListener(createOffscreen);
chrome.runtime.onStartup.addListener(createOffscreen);

// Message Routing
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'ANALYZE_IMAGE') {
        // Forward to Offscreen
        chrome.runtime.sendMessage({
            type: 'CLASSIFY_IMAGE',
            payload: message.payload
        }, (response) => {
            sendResponse(response);
        });
        return true;
    }

    if (message.type === 'LOG_THREAT') {
        // Save to Local Storage (Zero-Cost Database)
        chrome.storage.local.get(['threatLogs'], (result) => {
            const logs = result.threatLogs || [];
            logs.push(message.payload);
            // Limit to last 100 logs to save memory
            if (logs.length > 100) logs.shift();

            chrome.storage.local.set({ threatLogs: logs }, () => {
                console.log('SafeGuard: Threat Logged', message.payload);
            });
        });
    }
});
