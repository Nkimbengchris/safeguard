import * as tf from '@tensorflow/tfjs';
import * as nsfwjs from 'nsfwjs';

console.log('SafeGuard AI: Offscreen Worker Starting...');

let model;

// Load the model
async function loadModel() {
    try {
        // Load from CDN for now (Zero-Cost, no bundle size bloat)
        // In production, we would bundle this.
        model = await nsfwjs.load();
        console.log('SafeGuard AI: Model Loaded Successfully');
    } catch (err) {
        console.error('SafeGuard AI: Failed to load model', err);
    }
}

loadModel();

// Listen for messages from Background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'CLASSIFY_IMAGE') {
        classifyImage(message.payload.url, sendResponse);
        return true; // Keep channel open for async response
    }
});

async function classifyImage(url, sendResponse) {
    if (!model) {
        sendResponse({ error: 'Model not loaded yet' });
        return;
    }

    const img = document.getElementById('target');
    img.src = url;

    img.onload = async () => {
        try {
            const predictions = await model.classify(img);
            sendResponse({ predictions });
        } catch (err) {
            sendResponse({ error: err.message });
        }
    };

    img.onerror = (err) => {
        sendResponse({ error: 'Failed to load image' });
    };
}
