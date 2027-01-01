const bar = document.getElementById('pfLoadBar');
const statusEl = document.getElementById('pfLoadStatus');
const errorEl = document.getElementById('pfLoadError');

if (window.__PENFLOW_ANDROID_HANDOFF__) {
  const deepLink = window.__PENFLOW_ANDROID_HANDOFF__;
  if (bar) bar.style.width = '100%';
  if (statusEl) statusEl.textContent = 'Sign-in verified! Returning to Penflow AI Word Android app…';
  if (errorEl) {
    errorEl.style.display = 'block';
    errorEl.style.background = 'rgba(16, 185, 129, 0.14)';
    errorEl.style.borderColor = 'rgba(16, 185, 129, 0.45)';
    errorEl.style.color = '#d1fae5';
    const link = document.createElement('a');
    link.href = deepLink;
    link.textContent = 'Open Penflow AI Word App';
    link.style.cssText = 'display:inline-block;margin-top:8px;padding:10px 18px;border-radius:10px;background:#10b981;color:#022c22;font-weight:700;text-decoration:none;';
    errorEl.textContent = 'If the app did not reopen automatically, tap below: ';
    errorEl.appendChild(document.createElement('br'));
    errorEl.appendChild(link);
  }
  throw new Error('PENFLOW_ANDROID_OAUTH_HANDOFF');
}

// Live Multi-Page Document Camera Scanner (`window.__penflowOpenWebCamera`)
(function setupWebCameraScanner() {
  const modal = document.getElementById('pfCameraModal');
  const video = document.getElementById('pfCamVideo');
  const countEl = document.getElementById('pfCamCount');
  const msgEl = document.getElementById('pfCamMsg');
  const flashEl = document.getElementById('pfCamFlash');
  const trayEl = document.getElementById('pfCamTray');
  const torchBtn = document.getElementById('pfCamTorch');
  const flipBtn = document.getElementById('pfCamFlip');
  const closeBtn = document.getElementById('pfCamClose');
  const nativeBtn = document.getElementById('pfCamNativeBtn');
  const captureBtn = document.getElementById('pfCamCapture');
  const attachBtn = document.getElementById('pfCamAttach');

  let stream = null;
  let facing = 'environment';
  let torchOn = false;
  let pages = []; // Array<{ name: string, dataUrl: string, b64: string }>

  function stopStream() {
    torchOn = false;
    if (torchBtn) {
      torchBtn.style.display = 'none';
      torchBtn.textContent = 'Flash';
    }
    if (stream) {
      stream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
      stream = null;
    }
    if (video) video.srcObject = null;
  }

  function renderTray() {
    const n = pages.length;
    if (countEl) countEl.textContent = `${n} ${n === 1 ? 'page' : 'pages'}`;
    if (attachBtn) {
      attachBtn.textContent = n > 0 ? `Attach (${n})` : 'Attach (0)';
      attachBtn.disabled = n === 0;
    }
    if (!trayEl) return;
    trayEl.innerHTML = '';
    trayEl.classList.toggle('has-items', n > 0);
    pages.forEach((p, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'pf-cam-thumb';
      const img = document.createElement('img');
      img.src = p.dataUrl;
      img.alt = p.name;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.textContent = '×';
      rm.title = 'Remove page';
      rm.onclick = () => {
        pages.splice(idx, 1);
        renderTray();
      };
      wrap.appendChild(img);
      wrap.appendChild(rm);
      trayEl.appendChild(wrap);
    });
  }

  function closeModal() {
    stopStream();
    pages = [];
    renderTray();
    if (modal) modal.classList.remove('open');
  }

  function triggerSingleShotNativeCamera() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.setAttribute('capture', 'environment');
    input.style.display = 'none';
    document.body.appendChild(input);
    const cleanup = () => { try { input.remove(); } catch (_) {} };
    input.addEventListener('cancel', cleanup, { once: true });
    input.addEventListener('change', async () => {
      const file = input.files && input.files[0];
      cleanup();
      if (!file) return;
      try {
        const b64 = await compressFileToBase64Jpeg(file);
        if (b64 && typeof window.__penflowReceiveNativeFile === 'function') {
          const baseName = (file.name || `camera_scan_${Date.now()}.jpg`).replace(/\.[^.]+$/, '') + '.jpg';
          window.__penflowReceiveNativeFile(baseName, b64);
        }
      } catch (err) {
        console.error('Native camera capture read error:', err);
      }
    }, { once: true });
    input.click();
  }

  function compressFileToBase64Jpeg(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error);
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => {
          const raw = String(reader.result || '');
          const idx = raw.indexOf(',');
          resolve(idx >= 0 ? raw.slice(idx + 1) : '');
        };
        img.onload = () => {
          const maxDim = 2400;
          let w = img.naturalWidth || img.width || 1600;
          let h = img.naturalHeight || img.height || 1200;
          if (w > maxDim || h > maxDim) {
            const scale = maxDim / Math.max(w, h);
            w = Math.max(1, Math.round(w * scale));
            h = Math.max(1, Math.round(h * scale));
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx2d = canvas.getContext('2d');
          if (!ctx2d) { resolve(''); return; }
          ctx2d.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          resolve(dataUrl.split(',')[1] || '');
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  async function startCamera() {
    stopStream();
    if (captureBtn) captureBtn.disabled = true;
    if (msgEl) msgEl.textContent = 'Starting camera…';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      closeModal();
      triggerSingleShotNativeCamera();
      return;
    }
    try {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: facing },
            width: { ideal: 2560 },
            height: { ideal: 1920 }
          }
        });
      } catch (_) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
      }
      if (video) {
        video.srcObject = stream;
        await video.play().catch(() => {});
      }
      const track = stream.getVideoTracks()[0];
      if (track && typeof track.getCapabilities === 'function') {
        const caps = track.getCapabilities();
        if (caps && caps.torch && torchBtn) {
          torchBtn.style.display = 'inline-flex';
        }
      }
      if (captureBtn) captureBtn.disabled = false;
      if (msgEl) msgEl.textContent = 'Align document inside the frame and tap the shutter to capture 1 or more pages.';
    } catch (err) {
      if (msgEl) msgEl.textContent = 'Camera permission unavailable here — tap "System Cam" below to shoot with your device camera.';
      if (captureBtn) captureBtn.disabled = true;
    }
  }

  if (captureBtn) {
    captureBtn.onclick = () => {
      if (!video || !video.videoWidth || !video.videoHeight) return;
      const maxDim = 2400;
      let w = video.videoWidth;
      let h = video.videoHeight;
      if (w > maxDim || h > maxDim) {
        const scale = maxDim / Math.max(w, h);
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx2d = canvas.getContext('2d');
      if (!ctx2d) return;
      ctx2d.drawImage(video, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
      const b64 = dataUrl.split(',')[1] || '';
      if (!b64) return;
      const pageNum = pages.length + 1;
      pages.push({ name: `camera_page_${pageNum}_${Date.now()}.jpg`, dataUrl, b64 });
      if (flashEl) {
        flashEl.classList.add('on');
        setTimeout(() => flashEl.classList.remove('on'), 120);
      }
      renderTray();
      if (msgEl) msgEl.textContent = `Captured page ${pageNum}. Shoot another page or tap Attach (${pages.length}).`;
    };
  }

  if (flipBtn) {
    flipBtn.onclick = () => {
      facing = facing === 'environment' ? 'user' : 'environment';
      startCamera();
    };
  }

  if (torchBtn) {
    torchBtn.onclick = async () => {
      const track = stream && stream.getVideoTracks()[0];
      if (!track || typeof track.applyConstraints !== 'function') return;
      try {
        torchOn = !torchOn;
        await track.applyConstraints({ advanced: [{ torch: torchOn }] });
        torchBtn.textContent = torchOn ? 'Flash: On' : 'Flash';
      } catch (_) {
        torchOn = false;
      }
    };
  }

  if (nativeBtn) {
    nativeBtn.onclick = () => {
      closeModal();
      triggerSingleShotNativeCamera();
    };
  }

  if (attachBtn) {
    attachBtn.onclick = () => {
      const batch = pages.slice();
      closeModal();
      if (typeof window.__penflowReceiveNativeFile === 'function') {
        for (const p of batch) {
          window.__penflowReceiveNativeFile(p.name, p.b64);
        }
      }
    };
  }

  if (closeBtn) closeBtn.onclick = closeModal;
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  window.__penflowOpenWebCamera = () => {
    if (!modal) {
      triggerSingleShotNativeCamera();
      return;
    }
    pages = [];
    renderTray();
    modal.classList.add('open');
    startCamera();
  };
})();

// Prevent browser Save/Print/Open/Find dialogs so Penflow's native editor shortcuts work cleanly.
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey) {
    const k = (e.key || '').toLowerCase();
    if (k === 's' || k === 'p' || k === 'o' || k === 'f' || k === 'h' || k === 'k') {
      e.preventDefault();
    }
  }
}, { capture: true });

// Notify canvas immediately when entering/exiting Browser Fullscreen or when mobile virtual keyboard resizes visualViewport.
const onFsChange = () => window.dispatchEvent(new Event('resize'));
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);
if (window.visualViewport) {
  const syncViewport = () => {
    const c = document.getElementById('penflow_canvas');
    if (c && window.visualViewport) {
      c.style.height = Math.round(window.visualViewport.height) + 'px';
    }
    window.dispatchEvent(new Event('resize'));
  };
  window.visualViewport.addEventListener('resize', syncViewport);
}

function showError(msg) {
  if (statusEl) statusEl.textContent = 'Web Studio could not start in this browser.';
  if (errorEl) {
    errorEl.style.display = 'block';
    errorEl.textContent = msg;
  }
  window.parent?.postMessage({ type: 'penflow-studio-error', message: msg }, '*');
}

async function boot() {
  try {
    const { default: init } = await import('./penflow_studio.js?v=3.5.1');
    const wasmUrl = new URL('./penflow_studio_bg.wasm?v=3.5.1', import.meta.url);
    const response = await fetch(wasmUrl);
    if (!response.ok) {
      throw new Error(`Unable to load studio package (${response.status} ${response.statusText}).`);
    }

    const total = Number(response.headers.get('content-length') || 0);
    let moduleSource = response;

    if (response.body && total > 0 && typeof ReadableStream === 'function') {
      let loaded = 0;
      const reader = response.body.getReader();
      const stream = new ReadableStream({
        async pull(controller) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            return;
          }
          loaded += value.byteLength;
          const pct = Math.min(96, Math.max(8, Math.round((loaded / total) * 100)));
          if (bar) bar.style.width = pct + '%';
          if (statusEl) statusEl.textContent = `Loading Penflow AI Word Studio (${pct}%)…`;
          controller.enqueue(value);
        },
        cancel() {
          reader.cancel();
        }
      });
      const headers = new Headers(response.headers);
      if (!headers.get('content-type') || !headers.get('content-type').includes('wasm')) {
        headers.set('content-type', 'application/wasm');
      }
      moduleSource = new Response(stream, { status: response.status, headers });
    } else {
      if (bar) bar.style.width = '55%';
      if (statusEl) statusEl.textContent = 'Initializing Penflow AI Word Studio…';
    }

    await init({ module_or_path: moduleSource });

    if (bar) bar.style.width = '100%';
    if (statusEl) statusEl.textContent = 'Launching canvas…';

    const checkReady = () => {
      const loader = document.getElementById('penflow_loading');
      if (!loader || loader.style.display === 'none' || loader.hidden) {
        window.parent?.postMessage({ type: 'penflow-studio-ready' }, '*');
        return;
      }
      requestAnimationFrame(checkReady);
    };
    requestAnimationFrame(checkReady);
  } catch (err) {
    console.error('Penflow Studio boot error:', err);
    showError(err && err.message ? err.message : String(err));
  }
}

boot();
