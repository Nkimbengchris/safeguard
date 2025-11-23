# Project Charter: SafeGuard AI

## 1. Mission Statement
**"To protect the digital innocence of the next generation using privacy-first, edge-native Artificial Intelligence."**

We are building a browser extension that detects and blurs sensitive content (nudity) in real-time, running entirely on the user's device. No data leaves the laptop. Zero cloud costs. Infinite scalability.

## 2. The C-Suite (Roles & Responsibilities)

| Role | Name | Responsibility |
| :--- | :--- | :--- |
| **CEO** | **Christian** | Vision, Final Approval, Budget Authority ($10). |
| **COO** | **Patrick Chi** | Operations, Roadmap, Resource Allocation. |
| **CTO** | **Floyrd Ndahnde** | Technology Strategy, Architecture (Edge AI), Code Quality. |
| **CFO** | **Mabe Solange** | Financial Health, "Zero-Cost" Enforcement. |
| **CLO** | **Epeti Gene** | Privacy Compliance, Liability Mitigation, Ethical AI. |
| **CMO** | **Saava** | User Acquisition, Branding, Growth Hacking. |
| **CIO** | **Philippe Sigue** | Internal Systems, Data Analytics, Security Infrastructure. |

## 3. Technical Architecture (The "Floyrd" Standard)

### Core Principles
1.  **Privacy First:** Analysis happens on the CPU/GPU (Mac M1 Neural Engine). No images are uploaded.
2.  **Zero Cost:** We leverage the user's hardware. We use free tiers for analytics (Firebase/Supabase).
3.  **Scalability:** The architecture is "Serverless Edge". It scales to 1B users without increasing our server bill.

### The Stack
*   **Platform:** Chrome Extension (Manifest V3)
*   **Framework:** React + Vite (for UI)
*   **AI Engine:** TensorFlow.js + NSFW.js (Quantized MobileNetV2)
*   **Telemetry:** "Fire-and-Forget" JSON logs to Supabase (Free Tier).

## 4. Legal & Ethical Protocols (The "Epeti" Shield)
*   **The "Parental Redirect":** If a minor attempts to bypass the filter, they are redirected to a "Digital Safety" educational page, not just a block screen.
*   **Data Minimization:** We only log *events* (e.g., "Blocked on site X"), never the *content* (images).

## 5. Success Metrics (The "Saava" Scoreboard)
*   **MVP Goal:** < 100ms inference time per image.
*   **Growth Goal:** 1 Million Downloads.
*   **Budget Goal:** Spend < $10.

---
*Signed,*
*Patrick Chi, COO*
