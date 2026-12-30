# SafeGuard · Local image classification in Chrome

[![Run checks](https://github.com/Nkimbengchris/safeguard/actions/workflows/extension.yml/badge.svg)](https://github.com/Nkimbengchris/safeguard/actions/workflows/extension.yml)

**What happens when a page loads 20 images at once?** A shared image element can pair a model result with the wrong request. SafeGuard uses a separate image for every decode and queues inference through a single model instance.

[Queue](safeguard-extension/src/offscreen/queue.js) · [Tests](safeguard-extension/tests/queue.test.js) · [Browser permissions](safeguard-extension/manifest.json)

```mermaid
flowchart TD
  A["Content script blurs an eligible image"] --> B["Service worker forwards URL"]
  B --> C["Offscreen queue runs TensorFlow.js"]
  C --> D["Service worker returns result"]
  D --> E{"Current image flagged?"}
  E -->|Clean or error| F["Remove blur"]
  E -->|Flagged| G["Keep blur and send LOG_THREAT"]
  G --> H["Service worker stores the latest 100 flags"]
```

The [content script](safeguard-extension/src/content/index.js) ignores stale responses when a page changes an image. The [service worker](safeguard-extension/src/background/index.js) relays results and serializes history updates. Only the domain, category and timestamp are saved.

## Build and verify

Use Node 22 or 24 and run the following from the repository root.

```bash
cd safeguard-extension
npm ci
node --test
npm run build
```

Load the generated `dist` folder as an unpacked extension in a dedicated Chrome test profile, version 116 or newer. Open a local test page with ordinary photos and illustrations. Check simultaneous loads, a broken image and a dynamically added image. Open the popup and use **Privacy & storage** to clear any flags. The automated tests use mock classifiers to exercise ordering, failed decodes, model retries and bounded queue behavior. They do not measure recognition accuracy.

## Privacy and limits

- Inference runs in the browser. The offscreen document may request a second copy of the image from its source. The extension can access images on matching sites and processes their URLs in memory.
- The local log retains up to 100 flags with domain, category and time. The popup count describes that retained history.
- Eligible images may be visible before scanning. Images under 50 pixels in either dimension are skipped. CORS restrictions, queue overflow and decode errors can leave an image visible. A page redirects after four flags.
- This is a prototype. Classification can miss images or flag harmless ones. It does not provide guaranteed filtering or parental controls.

[MIT license](LICENSE) · [Original project charter](project_charter.md)
