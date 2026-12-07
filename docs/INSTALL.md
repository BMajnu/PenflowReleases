# Installation, Live Web Studio & Custom Fonts Guide

## 1. Windows Desktop App (Recommended — 31.1 MB)
- **System Requirements:** Windows 10 or Windows 11 (64-bit), 4 GB RAM or higher. No Microsoft Word, .NET, or WebView2 runtime required.
- **Download:** [`Penflow-AI-Word-Setup-3.1.0.exe`](https://github.com/BMajnu/PenflowReleases/releases/download/v3.1.0/Penflow-AI-Word-Setup-3.1.0.exe)
- **Install:** Run the setup file and follow the quick wizard (~10 seconds). After installation, Penflow automatically launches in standard user mode with native Windows Explorer `.pfd` live previews and right-click → *New → Penflow AI Word Document*.
- **Automatic Updates:** Penflow checks for signed/SHA-256 verified updates automatically and upgrades cleanly in 1 click.

## 2. Live Web Studio (Zero Install)
- Open **[https://bmajnu.github.io/PenflowReleases/app/](https://bmajnu.github.io/PenflowReleases/app/)** in any modern browser (Chrome, Edge, Brave, Firefox, or Safari with WebGPU/WebGL2).
- Sign in with Google or open **Settings → API Keys & Quota** to add your Gemini, OpenAI, Claude, DeepSeek, Groq, Mistral, OpenRouter, or Together AI key.
- Use the top-right **Fullscreen** button for distraction-free editing (`Esc` to exit).
- Export documents directly to standard **Microsoft Word (`.docx`)** or print-ready **PDF (`.pdf`)**.

## 3. Installing Custom Fonts in Web Studio
Penflow Web Studio ships with **SolaimanLipi** built-in plus a **14-font multilingual Web Font Pack** (`Kalpurush`, `Nikosh`, `Siyam Rupali`, `Hind Siliguri`, `Amiri`, `Caladea`, `Carlito`, `Noto Sans Devanagari`).

To add any additional custom font (such as `SutonnyMJ`, `Times New Roman`, `Li Ador Noirrit`, or institutional fonts):
1. **Via Settings:** Open **Settings → Document & Fonts → Font Pack & Web Font Installer**, click **Install Font File (.ttf / .otf / .woff2)**, and select one or more font files. They are saved permanently in your browser's IndexedDB storage.
2. **1-Click PC Font Import (Chrome/Edge):** Click **Load PC Installed Fonts (1-Click)** in either the Font dropdown or **Settings → Document & Fonts** to grant one-time read access to your PC's installed fonts.
3. **Drag & Drop:** Drag any `.ttf`, `.otf`, `.ttc`, `.woff`, or `.woff2` file directly onto the Penflow Web Studio canvas.
