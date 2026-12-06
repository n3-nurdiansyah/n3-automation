// =====================================================================
//  N3 Automation — daftar aksi & fungsi otomasi (dipakai bersama)
//  File ini dimuat oleh popup.html DAN background.js (menu klik kanan),
//  jadi cukup ubah di sini saja agar keduanya selalu sama.
// =====================================================================

// key   = id tombol di popup.html sekaligus id menu klik kanan
// group = pengelompokan (dipakai untuk pemisah di menu klik kanan)
const ACTIONS = {
    autoApl02Btn:    { group: 'APL02', label: 'Auto APL02',                    func: autoClickViewBukti },
    clickBtn:        { group: 'APL02', label: 'View Bukti',                    func: clickViewBukti },

    fillBtn:         { group: 'IA01',  label: 'Isi Semua Input',               func: fillInputs },
    checkIyaBtn:     { group: 'IA01',  label: '✔ Ya Semua',                    func: checkOptions, args: ['iya'] },
    checkTidakBtn:   { group: 'IA01',  label: '✖ Tidak Semua',                 func: checkOptions, args: ['tidak'] },

    fillTextareaBtn: { group: 'IA03',  label: 'Isi Semua Jawaban',             func: fillTextareas },

    checkMatriksBtn: { group: 'AK02',  label: 'Observasi, Lisan & Tertulis',   func: checkMultipleColumns, args: [[0, 3, 4]] },
    checkDitBtn:     { group: 'AK02',  label: 'DIT',                           func: checkMultipleColumns, args: [[4, 5]] },

    btnAk06:         { group: 'AK06',  label: '🚀 Proses Otomatis AK06',       func: prosesAk06 },

    // clipboardImage: aksi ini butuh gambar dari clipboard (foto bukti)
    btnAutoTuk:      { group: 'TUK',   label: 'Auto TUK (Sesuai + Layak + foto + submit)', func: prosesAutoTuk, clipboardImage: true },
};

// Jalankan satu aksi di tab tertentu.
// extraArgs ditambahkan setelah args bawaan (mis. gambar clipboard dari popup).
// Hasil: nilai yang dikembalikan fungsi di halaman (bila ada).
async function runAction(key, tabId, extraArgs = []) {
    const a = ACTIONS[key];
    if (!a) throw new Error('Aksi tidak dikenal: ' + key);
    const [res] = await chrome.scripting.executeScript({
        target: { tabId },
        func: a.func,
        args: [...(a.args || []), ...extraArgs]
    });
    return res?.result;
}

// =====================================================================
//  FUNGSI YANG DISUNTIKKAN KE HALAMAN
//  (dijalankan di halaman web, jadi harus berdiri sendiri)
// =====================================================================

function fillInputs() {
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.value = 'k';
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
}

function clickViewBukti() {
    function prosesSatuTombol() {
        const elements = Array.from(document.querySelectorAll('button, a, input[type="button"], input[type="submit"]'));
        const viewBuktiBtns = elements.filter(el => {
            const text = (el.innerText || el.value || '').trim().toLowerCase();
            return text.includes('view bukti') && !el.dataset.clicked;
        });

        if (viewBuktiBtns.length === 0) {
            // Cari tombol Selanjutnya dan klik
            const btnSelanjutnya = Array.from(document.querySelectorAll('button')).find(
                btn => (btn.textContent || '').trim().toLowerCase() === 'selanjutnya' && btn.classList.contains('btn-primary')
            );
            if (btnSelanjutnya) {
                btnSelanjutnya.click();
            } else {
                console.log('Tombol Selanjutnya tidak ditemukan');
            }
            return;
        }

        // Ambil satu tombol
        const btn = viewBuktiBtns[0];
        btn.dataset.clicked = 'true';
        btn.click();

        // Tunggu 1.5 detik untuk memastikan pop up sudah selesai muncul/loading
        setTimeout(() => {
            // 1. Coba klik tombol Tutup secara eksplisit jika ditemukan
            const btnTutup = Array.from(document.querySelectorAll('button')).find(
                b => (b.textContent || '').trim().toLowerCase() === 'tutup'
            );
            if (btnTutup) {
                btnTutup.click();
            }

            // 2. Aksi Fallback: Simulasikan klik di pojok kiri bawah (backdrop modal)
            const x = 10;
            const y = window.innerHeight - 10;
            const elBackdrop = document.elementFromPoint(x, y);
            if (elBackdrop) {
                elBackdrop.click();
                elBackdrop.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: x, clientY: y }));
                elBackdrop.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: x, clientY: y }));
            }

            // 3. Aksi Fallback: Simulasikan tekan tombol ESC (sering dipakai menutup pop up)
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
            document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));

            // Tunggu 1 detik lagi untuk memberikan waktu animasi pop up menghilang, lalu lanjut ke tombol berikutnya
            setTimeout(() => {
                prosesSatuTombol();
            }, 1000);
            
        }, 1500);
    }

    prosesSatuTombol();
}

function autoClickViewBukti() {
    function prosesSatuKali() {
        const elements = Array.from(document.querySelectorAll('button, a, input[type="button"], input[type="submit"]'));
        const viewBuktiBtns = elements.filter(el => {
            const text = (el.innerText || el.value || '').trim().toLowerCase();
            return text.includes('view bukti') && !el.dataset.clicked;
        });

        if (viewBuktiBtns.length > 0) {
            const btn = viewBuktiBtns[0];
            btn.dataset.clicked = 'true';
            btn.click();

            // Tunggu 1.5 detik untuk memastikan pop up sudah selesai muncul/loading
            setTimeout(() => {
                // 1. Coba klik tombol Tutup secara eksplisit jika ditemukan
                const btnTutup = Array.from(document.querySelectorAll('button')).find(
                    b => (b.textContent || '').trim().toLowerCase() === 'tutup'
                );
                if (btnTutup) {
                    btnTutup.click();
                }

                // 2. Aksi Fallback: Simulasikan klik di pojok kiri bawah (backdrop modal)
                const x = 10;
                const y = window.innerHeight - 10;
                const elBackdrop = document.elementFromPoint(x, y);
                if (elBackdrop) {
                    elBackdrop.click();
                    elBackdrop.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: x, clientY: y }));
                    elBackdrop.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: x, clientY: y }));
                }

                // 3. Aksi Fallback: Simulasikan tekan tombol ESC
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
                document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));

                // Tunggu 1 detik lagi untuk memberikan waktu animasi pop up menghilang, lanjut proses View Bukti berikutnya
                setTimeout(() => {
                    prosesSatuKali();
                }, 1000);
            }, 1500);
            return;
        }

        // Jika semua view bukti sudah diklik, klik Selanjutnya
        const btnSelanjutnya = Array.from(document.querySelectorAll('button')).find(
            btn => (btn.textContent || '').trim().toLowerCase() === 'selanjutnya' && btn.classList.contains('btn-primary')
        );
        
        if (btnSelanjutnya) {
            btnSelanjutnya.click();
            
            // Lanjut loop berikutnya setelah jeda 1.5 detik agar halaman/modal baru sempat dimuat
            setTimeout(() => {
                prosesSatuKali();
            }, 1500);
        } else {
            console.log('Tombol Selanjutnya tidak ditemukan. Menjalankan proses akhir APL02...');
            
            // 1. Pilih REKOMENDASI "Review"
            const selects = document.querySelectorAll('select');
            selects.forEach(sel => {
                const optReview = Array.from(sel.options).find(opt => (opt.text || '').toLowerCase().includes('review'));
                if (optReview) {
                    sel.value = optReview.value;
                    sel.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });

            setTimeout(() => {
                // 2. Klik "Pilih Metode Uji & MUK"
                const btnPilihMetode = Array.from(document.querySelectorAll('button')).find(
                    btn => (btn.textContent || '').includes('Pilih Metode Uji')
                );
                if (btnPilihMetode) btnPilihMetode.click();

                // Langkah pilih metode uji / observasi dimatikan: proses berhenti di sini
                console.log('Auto APL02 selesai: Review dipilih & tombol Pilih Metode Uji diklik'); 
            }, 1000);
        }
    }
    
    // Mulai siklus loop pertama
    prosesSatuKali();
}

function checkOptions(kataKunci) {
    const rows = document.querySelectorAll('tr');
    rows.forEach(row => {
        const checkboxes = row.querySelectorAll('input[type="checkbox"]');
        if (checkboxes.length >= 2) {
            if (kataKunci === 'iya' && !checkboxes[0].checked) {
                checkboxes[0].click();
            } else if (kataKunci === 'tidak' && !checkboxes[1].checked) {
                checkboxes[1].click();
            }
        }
    });
}

function fillTextareas() {
    // Cari semua elemen <textarea> di halaman
    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.value = 'Sudah terwakilkan saat observasi';
        // Memicu event agar perubahan terdeteksi oleh sistem website
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
    });
}

function checkMultipleColumns(indices) {
    const rows = document.querySelectorAll('tr');

    rows.forEach(row => {
        // Cari semua checkbox dalam satu baris (mengabaikan kolom teks di awal)
        const checkboxes = row.querySelectorAll('input[type="checkbox"]');

        if (checkboxes.length >= 5) {
            indices.forEach(index => {
                if (checkboxes[index] && !checkboxes[index].checked) {

                    // 1. Hapus paksa status 'disabled' agar bisa diubah
                    checkboxes[index].removeAttribute('disabled');

                    // 2. Ubah statusnya menjadi tercentang
                    checkboxes[index].checked = true;

                    // 3. Picu event agar framework website menyadari perubahan ini
                    checkboxes[index].dispatchEvent(new Event('change', { bubbles: true }));
                    checkboxes[index].dispatchEvent(new Event('click', { bubbles: true }));
                }
            });
        }
    });

    // Pilih Rekomendasi hasil asesmen: "Kompeten"
    const radioKompeten = document.querySelector('input[name="rekomendasi"][value="kompeten"]') || document.getElementById('kompeten');
    if (radioKompeten && !radioKompeten.checked) {
        radioKompeten.removeAttribute('disabled');
        radioKompeten.disabled = false;
        radioKompeten.click();
    }

    // Helper pengisian textarea yang kompatibel dengan React controlled input
    const setTextareaValue = (el, value) => {
        if (!el) return;
        el.removeAttribute('disabled');
        el.disabled = false;
        const nativeSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
        if (nativeSetter) {
            nativeSetter.call(el, value);
        } else {
            el.value = value;
        }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    };

    // Isi Tindak Lanjut & Komentar (jeda singkat setelah klik radio agar tidak tertimpa re-render)
    setTimeout(() => {
        const tindakLanjut = document.querySelector('textarea[name="tindakLanjut"]');
        setTextareaValue(tindakLanjut, 'Tidak ada');

        const catatanTambahan = document.querySelector('textarea[name="catatanTambahan"]');
        setTextareaValue(
            catatanTambahan,
            'Seluruh Kriteria Unjuk Kerja (KUK) terpenuhi secara konsisten berdasarkan bukti-bukti asesmen yang dikumpulkan.'
        );

        // Klik tombol tanda tangan di dalam card Asesor jika masih ada (belum muncul gambar TTD)
        setTimeout(() => {
            const asesorCard = Array.from(document.querySelectorAll('.card-body')).find(card => {
                const heading = card.querySelector('h6');
                return heading && heading.textContent.trim().toLowerCase().includes('asesor');
            });

            if (asesorCard && !asesorCard.querySelector('img')) {
                const btnTtd = asesorCard.querySelector('button:not([disabled])') || asesorCard.querySelector('button');
                if (btnTtd) {
                    btnTtd.click();
                }
            }
        }, 200);
    }, 100);
}

function prosesAk06() {
    // 1. Ceklis semua checkbox di halaman (termasuk membuka paksa jika statusnya disabled)
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        if (!cb.checked) {
            cb.removeAttribute('disabled');
            cb.checked = true;
            cb.dispatchEvent(new Event('change', { bubbles: true }));
            cb.dispatchEvent(new Event('click', { bubbles: true }));
        }
    });

    // 2. Isi semua textarea dengan tanda "-"
    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.value = '-';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // 3. Pilih opsi ke-2 pada setiap tag <select>
    document.querySelectorAll('select').forEach(select => {
        // Memastikan dropdown memiliki minimal 2 opsi agar tidak error
        if (select.options.length > 1) {
            // Dalam array/index JavaScript, 0 adalah opsi pertama ("Pilih..."), 
            // 1 adalah opsi kedua ("L/IA.03 - T/DPT")
            select.selectedIndex = 1;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    // 4. Klik tombol yang bertipe "button"
    const btnTypeButton = document.querySelector('button[type="button"]');
    if (btnTypeButton) {
        btnTypeButton.click();
    }
}

// Auto TUK: pilih semua "Sesuai" → centang "Layak" → upload foto dari clipboard → submit.
// imageDataUrl: gambar dari clipboard yang sudah dibaca popup (null jika dari menu klik kanan,
// maka halaman membaca clipboard sendiri).
async function prosesAutoTuk(imageDataUrl) {
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    // Notifikasi kecil di pojok halaman (tanpa tombol OK, hilang sendiri)
    function toast(msg, ok) {
        const el = document.createElement('div');
        el.textContent = msg;
        el.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:2147483647;max-width:340px;' +
            'padding:12px 16px;border-radius:10px;font:600 13px/1.4 system-ui,sans-serif;color:#fff;' +
            'box-shadow:0 6px 20px rgba(0,0,0,.25);background:' + (ok ? '#16a34a' : '#dc2626');
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 5000);
    }

    function selesai(ok, msg) {
        toast((ok ? '✔ ' : '✖ ') + msg, ok);
        return { ok, msg };
    }

    // ---------- Ambil gambar ----------
    function dataUrlToBlob(dataUrl) {
        const [head, b64] = dataUrl.split(',');
        const type = head.match(/data:(.*?);/)[1];
        const bin = atob(b64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return new Blob([arr], { type });
    }

    async function bacaClipboard() {
        // Cara 1: Clipboard API
        try {
            const items = await navigator.clipboard.read();
            for (const item of items) {
                const type = item.types.find(t => t.startsWith('image/'));
                if (type) return await item.getType(type);
            }
        } catch (e) { /* lanjut ke cara 2 */ }

        // Cara 2: paste ke elemen sementara (memakai izin clipboardRead extension)
        return await new Promise(resolve => {
            const box = document.createElement('div');
            box.contentEditable = 'true';
            box.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
            document.body.appendChild(box);
            let hasil = null;
            box.addEventListener('paste', e => {
                const f = Array.from(e.clipboardData?.files || []).find(f => f.type.startsWith('image/'));
                if (f) hasil = f;
                e.preventDefault();
            });
            box.focus();
            try { document.execCommand('paste'); } catch (e) { }
            box.remove();
            resolve(hasil);
        });
    }

    // Cara 3 (tanpa izin apa pun): minta pengguna menekan Ctrl+V di halaman
    function tungguCtrlV(detik) {
        return new Promise(resolve => {
            const box = document.createElement('div');
            box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;' +
                'background:rgba(20,20,40,.45);font:600 16px/1.5 system-ui,sans-serif;';
            box.innerHTML = '<div style="background:#fff;color:#1f2430;padding:24px 28px;border-radius:14px;' +
                'text-align:center;max-width:380px;box-shadow:0 10px 40px rgba(0,0,0,.3)">' +
                '<div style="font-size:34px">📋</div>' +
                '<div>Tekan <kbd style="background:#eee;border-radius:5px;padding:2px 8px">Ctrl</kbd> + ' +
                '<kbd style="background:#eee;border-radius:5px;padding:2px 8px">V</kbd> untuk menempel screenshot</div>' +
                '<div style="font-weight:400;font-size:13px;color:#6b7280;margin-top:6px">' +
                'Belum screenshot? Tekan Win+Shift+S dulu, lalu Ctrl+V di sini.<br>' +
                'Klik area gelap / tekan Esc untuk batal. <span id="n3sisa"></span></div></div>';
            document.body.appendChild(box);

            let sisa = detik;
            const sisaEl = box.querySelector('#n3sisa');
            const tick = setInterval(() => {
                sisaEl.textContent = `(${sisa--} dtk)`;
                if (sisa < 0) selesaiTunggu(null);
            }, 1000);

            function selesaiTunggu(file) {
                clearInterval(tick);
                document.removeEventListener('paste', onPaste, true);
                document.removeEventListener('keydown', onKey, true);
                box.remove();
                resolve(file);
            }
            function onPaste(e) {
                const f = Array.from(e.clipboardData?.files || []).find(f => f.type.startsWith('image/'));
                e.preventDefault();
                e.stopPropagation();
                if (f) selesaiTunggu(f);
                else sisaEl.textContent = '— yang ditempel bukan gambar, coba lagi';
            }
            function onKey(e) {
                if (e.key === 'Escape') selesaiTunggu(null);
            }
            box.addEventListener('click', e => { if (e.target === box) selesaiTunggu(null); });
            document.addEventListener('paste', onPaste, true);
            document.addEventListener('keydown', onKey, true);
        });
    }

    let blob = imageDataUrl ? dataUrlToBlob(imageDataUrl) : await bacaClipboard();
    if (!blob) blob = await tungguCtrlV(60);
    if (!blob) {
        return selesai(false, 'Dibatalkan: tidak ada screenshot yang ditempel. Belum ada yang diubah.');
    }

    // ---------- 1. Pilih semua "Sesuai" ----------
    function getDiv(idx) {
        let c = 0;
        for (const s of document.querySelectorAll('span')) {
            if (s.textContent.trim() === 'Sesuai') {
                if (c === idx) return s.parentElement;
                c++;
            }
        }
        return null;
    }
    let total = 0;
    document.querySelectorAll('span').forEach(s => {
        if (s.textContent.trim() === 'Sesuai') total++;
    });
    for (let i = 0; i < total; i++) {
        const div = getDiv(i);
        if (div) div.click();
        await sleep(300);
    }

    // ---------- 2. Status: centang "Layak" ----------
    function centangTeks(teks) {
        // Elemen paling dalam yang teksnya persis sama (jadi "Tidak Layak" tidak ikut)
        const el = Array.from(document.querySelectorAll('label, span, div, p'))
            .find(e => e.textContent.trim() === teks &&
                !Array.from(e.children).some(c => c.textContent.trim() === teks));
        if (!el) return false;

        const label = el.closest('label');
        let input = label?.control || null;
        if (!input && el.previousElementSibling?.matches('input')) input = el.previousElementSibling;
        if (!input) {
            const boxes = el.parentElement?.querySelectorAll('input[type="checkbox"], input[type="radio"]') || [];
            if (boxes.length === 1) input = boxes[0];
        }

        if (input) {
            if (!input.checked) input.click();
        } else {
            (label || el.parentElement || el).click();
        }
        return true;
    }
    const layakOk = centangTeks('Layak');
    await sleep(300);

    // ---------- 3. Foto: tempel (Ctrl+V) ke area Foto Bukti ----------
    const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
    const file = new File([blob], `bukti-tuk-${Date.now()}.${ext}`, { type: blob.type || 'image/png' });

    // Cari kartu "Foto Bukti Verifikasi" (naik dari judulnya sampai ketemu tombol Upload Foto)
    const judulFoto = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,label,p,span,div'))
        .find(e => /foto bukti/i.test(e.textContent) && e.textContent.trim().length < 40);
    let kartuFoto = judulFoto;
    while (kartuFoto && kartuFoto !== document.body &&
        !Array.from(kartuFoto.querySelectorAll('button, input[type="file"]'))
            .some(b => b.type === 'file' || /upload/i.test(b.textContent))) {
        kartuFoto = kartuFoto.parentElement;
    }
    if (!kartuFoto || kartuFoto === document.body) kartuFoto = null;

    const inputFoto = (kartuFoto && kartuFoto.querySelector('input[type="file"]')) ||
        document.querySelector('input[type="file"]');
    // Gambar pratinjau yang benar-benar tampil di kartu foto
    const imgTampil = () => kartuFoto
        ? Array.from(kartuFoto.querySelectorAll('img')).filter(i => i.getAttribute('src') && i.offsetParent !== null).length
        : 0;
    const jumlahImgAwal = imgTampil();

    function fotoTerpasang() {
        if (inputFoto && inputFoto.files && inputFoto.files.length) return true;
        return imgTampil() > jumlahImgAwal;
    }

    function tempel(target) {
        const dt = new DataTransfer();
        dt.items.add(file);
        target.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    }

    async function tungguFoto(ms) {
        for (let t = 0; t < ms; t += 200) {
            if (fotoTerpasang()) return true;
            await sleep(200);
        }
        return fotoTerpasang();
    }

    let caraFoto = null;
    if (kartuFoto) {
        // Tempel ke beberapa titik di dalam kartu (handler paste bisa dipasang di elemen mana saja)
        const hint = Array.from(kartuFoto.querySelectorAll('p, small, span, div'))
            .find(e => /ctrl\s*\+\s*v|tempel/i.test(e.textContent) && e.children.length === 0);
        const tombolUpload = Array.from(kartuFoto.querySelectorAll('button')).find(b => /upload/i.test(b.textContent));
        const targets = [hint, tombolUpload, kartuFoto].filter(Boolean);

        for (const t of targets) {
            if (kartuFoto.tabIndex >= 0) kartuFoto.focus();
            tempel(t);
            if (await tungguFoto(2500)) { caraFoto = 'tempel'; break; }
        }
    }
    if (!caraFoto) {
        // Situs mungkin mendengarkan paste di tingkat dokumen
        tempel(document.activeElement || document.body);
        if (await tungguFoto(1500)) caraFoto = 'tempel';
    }
    if (!caraFoto && inputFoto) {
        // Cadangan terakhir: isi langsung ke input file
        const dt = new DataTransfer();
        dt.items.add(file);
        inputFoto.files = dt.files;
        inputFoto.dispatchEvent(new Event('input', { bubbles: true }));
        inputFoto.dispatchEvent(new Event('change', { bubbles: true }));
        if (await tungguFoto(1500)) caraFoto = 'input file';
    }
    if (!caraFoto) {
        return selesai(false, `${total} baris Sesuai & Layak sudah dipilih, tapi foto gagal ditempel. Tekan Ctrl+V manual di area Foto Bukti lalu klik Simpan.`);
    }

    // ---------- 4. Klik "Simpan Data Verifikasi" (tunggu sampai aktif) ----------
    function cariTombolSimpan() {
        const btns = Array.from(document.querySelectorAll('button'));
        return btns.find(b => /simpan data verifikasi/i.test(b.textContent)) ||
            btns.find(b => /simpan/i.test(b.textContent)) ||
            document.querySelector('button[type="submit"]');
    }

    let btnSimpan = null;
    for (let t = 0; t < 15000; t += 300) {   // tunggu maks. 15 detik (foto mungkin sedang diunggah)
        btnSimpan = cariTombolSimpan();
        if (btnSimpan && !btnSimpan.disabled && btnSimpan.getAttribute('aria-disabled') !== 'true') break;
        await sleep(300);
    }
    if (!btnSimpan) {
        return selesai(false, 'Semua sudah diisi, tapi tombol Simpan tidak ditemukan.');
    }
    if (btnSimpan.disabled || btnSimpan.getAttribute('aria-disabled') === 'true') {
        return selesai(false, 'Semua sudah diisi, tapi tombol Simpan masih nonaktif setelah 15 detik. Cek isian yang kurang.');
    }
    btnSimpan.click();

    return selesai(true, `Auto TUK selesai: ${total} baris Sesuai` +
        (layakOk ? ', status Layak' : ' (checkbox Layak tidak ditemukan!)') + ', foto ditempel, disimpan.');
}
