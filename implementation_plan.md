# Implementation Plan: SafeGuard AI

## Phase 1: Foundation (Current)

- [ ] Initialize Repository (Vite + React + CRXJS)
- [ ] Configure Manifest V3 (Permissions: `activeTab`, `scripting`, `storage`)
- [ ] Set up "Hello World" Popup and Content Script

## Phase 2: The Brain (TensorFlow.js Integration)

- [ ] Download and bundle `nsfwjs` model (quantized) to avoid runtime fetching.
- [ ] Create `AIWorker.js` (Offscreen Document or Service Worker) to load the model.
- [ ] Implement `classifyImage(imageUrl)` function.

## Phase 3: The Interceptor (DOM Manipulation)

- [ ] Create `ContentScanner.js` using `MutationObserver`.
- [ ] Logic:
    1. Scan page for `<img>` tags.
    2. Apply `filter: blur(20px)` immediately (Optimistic UI).
    3. Send image to `AIWorker` for classification.
    4. If Safe -> Unblur.
    5. If Unsafe -> Keep blurred + Add "Unblock" button (Password protected).

## Phase 4: The Data (Analytics)

- [ ] Set up Supabase (Free Tier).
- [ ] Create `Logger.js` service.
- [ ] Send anonymous heartbeat: `{ "threats_blocked": 5, "domain": "example.com" }`.

## Phase 5: Polish & Release

- [ ] UI Design (Apple-style: Clean, Minimal, White/Blue).
- [ ] Performance Audit (Ensure Mac M1 doesn't overheat).
- [ ] Publish to Chrome Web Store.
