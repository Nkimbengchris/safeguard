import test from 'node:test';
import assert from 'node:assert/strict';
import { createQueue } from '../src/offscreen/queue.js';

test('overlapping requests retain their own result and share one model', async () => {
    let loads = 0;
    const classify = createQueue(async () => {
        loads++;
        return {classify: image => image.id};
    }, async id => ({id}));
    assert.deepEqual(await Promise.all(['a','b','c'].map(classify)), ['a','b','c']);
    assert.equal(loads, 1);
});

test('a decode failure does not poison the next request', async () => {
    const classify = createQueue(async () => ({classify: x => x}), async id => {
        if (!id) throw new Error('bad input');
        return id;
    });
    await assert.rejects(classify(''), /bad input/);
    assert.equal(await classify('valid'), 'valid');
});

test('the queue rejects excess work and permits a model retry', async () => {
    let attempts = 0;
    const classify = createQueue(async () => {
        if (++attempts === 1) throw new Error('offline');
        return {classify: x => x};
    }, async x => x, 1);
    const first = classify('a');
    await assert.rejects(classify('b'), /Queue full/);
    await assert.rejects(first, /offline/);
    assert.equal(await classify('c'), 'c');
});
