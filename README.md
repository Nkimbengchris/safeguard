# 🛡️ SafeGuard AI

> **Privacy-First, Edge-Native Sensitive Content Blocking.**
> *Protecting digital innocence with zero-cost, on-device Artificial Intelligence.*

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-MVP-success.svg)
![Stack](https://img.shields.io/badge/tech-TensorFlow.js%20%7C%20React%20%7C%20Vite-orange)

---

## 📖 The Mission

**SafeGuard AI** is a browser extension designed to detect and blur sensitive content (nudity) in real-time. Unlike traditional blockers that rely on blacklists or cloud APIs, SafeGuard AI runs **entirely on the user's device** (Edge AI).

### Why This Matters?

1. **Privacy:** No images ever leave the user's computer. Analysis happens locally.
2. **Scalability:** Zero server costs. We leverage the user's hardware (CPU/GPU) for inference.
3. **Speed:** Real-time interception using the `MutationObserver` API.

---

## 🏗️ Architecture

The project follows a **"Serverless Edge"** architecture:

* **The Brain:** `TensorFlow.js` running a quantized `MobileNetV2` model.
* **The Body:** Chrome Extension (Manifest V3) built with React & Vite.
* **The Nervous System:** Offscreen Documents for non-blocking AI processing.
* **The Memory:** Local Storage for private, on-device threat analytics.

### Directory Structure

```
safeguard_ai/
├── safeguard-extension/    # The Core Application
│   ├── src/background/     # Service Workers (Orchestration)
│   ├── src/content/        # DOM Manipulation (The Shield)
│   ├── src/offscreen/      # AI Inference Engine (The Brain)
│   └── src/options/        # User Settings
├── project_charter.md      # Strategic Vision
└── implementation_plan.md  # Technical Roadmap
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js & npm
* Google Chrome (Developer Mode)

### Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/YOUR_USERNAME/safeguard_ai.git
    ```

2. Install dependencies:

    ```bash
    cd safeguard_ai/safeguard-extension
    npm install
    ```

3. Build the extension:

    ```bash
    npm run build
    ```

4. Load into Chrome:
    * Go to `chrome://extensions`
    * Enable **Developer Mode**
    * Click **Load Unpacked** -> Select `safeguard-extension/dist`

---

## 🔮 Future Roadmap

- [ ] **Cloud Sync:** Optional encrypted sync for parental controls.
* [ ] **Custom Models:** Support for violence/gore detection.
* [ ] **Mobile App:** iOS Safari Extension port.

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ by Christian & The SafeGuard Team.*
