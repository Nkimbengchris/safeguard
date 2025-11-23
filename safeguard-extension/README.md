# SafeGuard AI

**"Protecting Digital Innocence."**

SafeGuard AI is a privacy-first, edge-native Chrome Extension that detects and blurs sensitive content in real-time using TensorFlow.js.

## 🚀 Installation (Developer Mode)

Since we are in the "Stealth Phase" (not yet on the Chrome Web Store), you must install it manually:

1. **Open Chrome** and navigate to `chrome://extensions`.
2. **Enable Developer Mode** (Toggle in the top right corner).
3. Click **"Load unpacked"**.
4. Select the `dist` folder inside `~/safeguard_ai/safeguard-extension`.
    * *(Note: If you don't see `dist`, run `npm run build` in the terminal first).*

## 🛠️ How It Works

1. **The Shield:** Automatically scans every image on a webpage.
2. **The Brain:** Uses a quantized MobileNetV2 model (running in an offscreen document) to classify images.
3. **The Action:**
    * **Safe:** Image remains visible.
    * **Unsafe:** Image is blurred immediately.
    * **Critical:** If a page has >3 threats, you are redirected to safety.

## 📊 Analytics

Click the extension icon in your toolbar to see your **Personal Threat Dashboard**.

* **Zero-Cost:** All data is stored locally on your device (`chrome.storage.local`).
* **Privacy:** No data is ever sent to the cloud.

---
*Built by the SafeGuard AI Team (Atlas, Vector, Ledger, Justitia, Nova, Nexus)*
