// --- FITUR 1: ISI INPUT TEXT ---
document.getElementById('fillBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: fillInputs });
});

function fillInputs() {
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.value = 'k';
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
}

// --- FITUR 2: KLIK VIEW BUKTI ---
document.getElementById('clickBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: clickViewBukti });
});

document.getElementById('autoApl02Btn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: autoClickViewBukti });
});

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

// --- FITUR 3: CENTANG IYA / TIDAK BERDASARKAN URUTAN KOLOM ---
document.getElementById('checkIyaBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkOptions, args: ['iya'] });
});

document.getElementById('checkTidakBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkOptions, args: ['tidak'] });
});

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

// --- FITUR 4: ISI TEXTAREA ---
document.getElementById('fillTextareaBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: fillTextareas });
});

function fillTextareas() {
    // Cari semua elemen <textarea> di halaman
    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.value = 'Sudah terwakilkan saat observasi';
        // Memicu event agar perubahan terdeteksi oleh sistem website
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
    });
}

//fitur 5
document.getElementById('checkMatriksBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Mengirimkan array [0, 3, 4] yang mewakili kolom ke-1, ke-4, dan ke-5
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: checkMultipleColumns,
        args: [[0, 3, 4]]
    });
});

document.getElementById('checkDitBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Mengirimkan array [4, 5] yang mewakili kolom ke-5 (Tertulis) dan ke-6 (Kerja)
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: checkMultipleColumns,
        args: [[4, 5]]
    });
});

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

// --- FITUR 6: PROSES OTOMATIS AK06 ---
document.getElementById('btnAk06').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesAk06 });
});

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

// --- FITUR 7: PILIH TUK ---
document.getElementById('btnPilihTuk').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesPilihTuk });
});

function simulateReactClick(element) {
    if (!element) return;
    const events = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'];
    events.forEach(type => {
        const ev = new MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            view: window,
            buttons: 1
        });
        element.dispatchEvent(ev);
    });
}

function prosesPilihTuk() {
    function getDiv(idx) {
        const spans = document.querySelectorAll('span');
        let c = 0;
        for (let s of spans) {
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
    alert('Menjalankan Pilih TUK...\nDitemukan ' + total + ' baris.');
    let i = 0;
    function clickNext() {
        if (i < total) {
            const div = getDiv(i);
            if (div) div.click();
            i++;
            setTimeout(clickNext, 300);
        }
    }
    clickNext();
}

// --- FITUR 8: SAVE TUK ---
document.getElementById('btnSaveTuk').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesSaveTuk });
});

function prosesSaveTuk() {
    function getDiv(idx) {
        const spans = document.querySelectorAll('span');
        let c = 0;
        for (let s of spans) {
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
    alert('Menjalankan Save TUK...\nDitemukan ' + total + ' baris.');
    let i = 0;
    function clickNext() {
        if (i < total) {
            const div = getDiv(i);
            if (div) div.click();
            i++;
            setTimeout(clickNext, 300);
        } else {
            setTimeout(() => {
                const btnSubmit = document.querySelector('button[type="submit"]');
                if (btnSubmit) {
                    btnSubmit.click();
                    setTimeout(() => {
                        window.history.back();
                    }, 3000);
                } else {
                    alert('Tombol Submit tidak ditemukan!');
                }
            }, 1000);
        }
    }
    clickNext();
}

// --- FITUR BARU: AUTO TUK ---
document.getElementById('btnAutoTuk')?.addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesAutoTuk });
});

function prosesAutoTuk() {
    function getDiv(idx) {
        const spans = document.querySelectorAll('span');
        let c = 0;
        for (let s of spans) {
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
    alert('Menjalankan Auto TUK...\nDitemukan ' + total + ' baris.');
    let i = 0;
    function clickNext() {
        if (i < total) {
            const div = getDiv(i);
            if (div) div.click();
            i++;
            setTimeout(clickNext, 300);
        } else {
            setTimeout(() => {
                const btnSubmit = document.querySelector('button[type="submit"]');
                if (btnSubmit) {
                    btnSubmit.click();
                } else {
                    console.log('Tombol Submit tidak ditemukan');
                }
            }, 1000);
        }
    }
    clickNext();
}