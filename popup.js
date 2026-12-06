// Logika tiap aksi ada di actions.js (dipakai bersama dengan menu klik kanan).
// File ini hanya menghubungkan tombol popup ke aksi tersebut + status bar.

const statusEl = document.getElementById('status');
const statusText = document.getElementById('statusText');

function setStatus(state, text) {
    statusEl.className = state;
    statusText.textContent = text;
}

function buttonName(btn) {
    const txt = btn.querySelector('.txt');
    return (txt ? txt.firstChild.textContent : btn.textContent).trim();
}

function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(blob);
    });
}

// Cara 2: paste ke elemen tersembunyi (butuh izin "clipboardRead" di manifest)
function pasteImageViaExecCommand() {
    const box = document.createElement('div');
    box.contentEditable = 'true';
    box.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(box);
    let file = null;
    const onPaste = e => {
        file = Array.from(e.clipboardData?.files || []).find(f => f.type.startsWith('image/')) || null;
        e.preventDefault();
    };
    box.addEventListener('paste', onPaste);
    box.focus();
    const ok = document.execCommand('paste');
    box.remove();
    return { ok, file };
}

// Baca gambar dari clipboard → { img: dataUrl | null, info: penjelasan bila gagal }
async function readClipboardImage() {
    const notes = [];

    // Cara 1: Clipboard API
    try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
            const type = item.types.find(t => t.startsWith('image/'));
            if (type) return { img: await blobToDataUrl(await item.getType(type)) };
        }
        const types = items.flatMap(i => i.types);
        notes.push(`isi clipboard: ${types.length ? types.join(', ') : 'kosong'}`);
    } catch (e) {
        notes.push(`Clipboard API: ${e.name || ''} ${e.message || e}`.trim());
    }

    // Cara 2: execCommand('paste')
    try {
        const { ok, file } = pasteImageViaExecCommand();
        if (file) return { img: await blobToDataUrl(file) };
        notes.push(ok ? 'paste: tidak ada gambar' : 'paste: ditolak (reload extension?)');
    } catch (e) {
        notes.push(`paste: ${e.message || e}`);
    }

    console.warn('N3 Automation - gagal baca clipboard:', notes);
    return { img: null, info: notes.join(' | ') };
}

for (const [key, action] of Object.entries(ACTIONS)) {
    const btn = document.getElementById(key);
    if (!btn) continue;

    btn.addEventListener('click', async () => {
        const name = buttonName(btn);
        let clipboardInfo = '';
        try {
            const extraArgs = [];
            if (action.clipboardImage) {
                setStatus('busy', 'Membaca screenshot dari clipboard...');
                const { img, info } = await readClipboardImage();
                if (img) {
                    extraArgs.push(img);
                } else {
                    // Popup gagal membaca → biarkan halaman mencoba membaca clipboard sendiri.
                    // Jika halaman juga gagal, prosesnya berhenti tanpa mengubah apa pun.
                    extraArgs.push(null);
                    console.warn('N3 Automation: popup tidak dapat gambar, dicoba dari halaman.', info);
                }
                clipboardInfo = info;
            }

            setStatus('busy', `Menjalankan ${name}...`);
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            const result = await runAction(key, tab.id, extraArgs);

            if (result && typeof result === 'object' && 'ok' in result) {
                setStatus(result.ok ? 'success' : 'error',
                    result.msg + (!result.ok && clipboardInfo ? `  [${clipboardInfo}]` : ''));
            } else {
                setStatus('success', `${name} dijalankan`);
            }
        } catch (err) {
            setStatus('error', `Gagal: ${err.message || 'halaman tidak didukung'}`);
        }
    });
}
