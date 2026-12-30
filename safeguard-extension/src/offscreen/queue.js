// One model and one active classification. Limit pending image decodes on large pages.
export function createQueue(loadModel, decode, limit = 32) {
    let model;
    let tail = Promise.resolve();
    let pending = 0;
    return function classify(url) {
        if (pending >= limit) return Promise.reject(new Error('Queue full'));
        pending += 1;
        const task = tail.then(async () => {
            if (!model) model = await loadModel();
            const image = await decode(url);
            return model.classify(image);
        });
        tail = task.catch(() => {}).finally(() => { pending -= 1; });
        return task;
    };
}

export function decodeImage(url) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.referrerPolicy = 'no-referrer';
        const timeout = setTimeout(() => {
            image.onload = image.onerror = null;
            image.removeAttribute('src');
            reject(new Error('Image timeout'));
        }, 8000);
        image.onload = () => { clearTimeout(timeout); resolve(image); };
        image.onerror = () => { clearTimeout(timeout); reject(new Error('Image unavailable')); };
        image.src = url;
    });
}
