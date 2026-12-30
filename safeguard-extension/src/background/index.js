let creating;
async function ensureOffscreen() {
    if (await chrome.offscreen.hasDocument()) return;
    creating ??= chrome.offscreen.createDocument({
        url: 'src/offscreen/offscreen.html',
        reasons: ['BLOBS'],
        justification: 'Decode images for local TensorFlow.js inference',
    }).finally(() => { creating = undefined; });
    return creating;
}

let writes = Promise.resolve();
chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (sender.id !== chrome.runtime.id || !sender.tab) return;
    if (message.type === 'ANALYZE_IMAGE') {
        ensureOffscreen()
            .then(() => chrome.runtime.sendMessage({ type: 'CLASSIFY_IMAGE', payload: message.payload }))
            .then(result => respond(result), () => respond({ error: 'Worker unavailable' }));
        return true;
    }
    if (message.type === 'LOG_THREAT') {
        // Keep a bounded local history. Never persist image URLs or pixels.
        writes = writes.then(async () => {
            const { threatLogs = [] } = await chrome.storage.local.get('threatLogs');
            const { domain, timestamp, category } = message.payload;
            await chrome.storage.local.set({
                threatLogs: [...threatLogs.slice(-99), { domain, timestamp, category }],
            });
        }).catch(() => console.warn('Could not update local history'));
    }
});
