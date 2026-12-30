import '@tensorflow/tfjs';
import * as nsfwjs from 'nsfwjs';
import { createQueue, decodeImage } from './queue.js';

const classify = createQueue(() => nsfwjs.load(), decodeImage);

chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (message.type !== 'CLASSIFY_IMAGE' || sender.id !== chrome.runtime.id) return;
    classify(message.payload.url).then(
        predictions => respond({ predictions }),
        () => respond({ error: 'Classification unavailable' })
    );
    return true;
});
