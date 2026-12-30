document.querySelector('#clear').addEventListener('click', async () => {
    const status = document.querySelector('#status');
    try {
        await chrome.storage.local.remove('threatLogs');
        status.textContent = 'Local history cleared.';
    } catch {
        status.textContent = 'Could not clear history. Please try again.';
    }
});
