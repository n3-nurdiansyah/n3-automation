chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.removeAll(() => {
        // Membuat parent menu utama (opsional, bisa juga dibuat satu-satu tanpa parent)
        chrome.contextMenus.create({
        id: "n3_automation",
        title: "N3 Automation",
        contexts: ["all"]
    });

    // Menambahkan submenu
    chrome.contextMenus.create({
        id: "view_bukti",
        parentId: "n3_automation",
        title: "Klik View Bukti",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "auto_apl02",
        parentId: "n3_automation",
        title: "Auto APL02",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "isi_oke",
        parentId: "n3_automation",
        title: "Isi Input Text 'oke'",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "centang_iya",
        parentId: "n3_automation",
        title: "✔ Centang Semua Iya",
        contexts: ["all"]
    });
    
    chrome.contextMenus.create({
        id: "centang_tidak",
        parentId: "n3_automation",
        title: "✖ Centang Semua Tidak",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "isi_textarea",
        parentId: "n3_automation",
        title: "Isi Semua Textarea",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "centang_ak02",
        parentId: "n3_automation",
        title: "✔ Centang Observasi, Lisan & Tertulis AK02",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "centang_dit",
        parentId: "n3_automation",
        title: "DIT",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "proses_ak06",
        parentId: "n3_automation",
        title: "🚀 Proses Otomatis AK06",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "pilih_tuk",
        parentId: "n3_automation",
        title: "Pilih TUK",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "save_tuk",
        parentId: "n3_automation",
        title: "Save TUK",
        contexts: ["all"]
    });

    chrome.contextMenus.create({
        id: "auto_tuk",
        parentId: "n3_automation",
        title: "Auto TUK",
        contexts: ["all"]
    });
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "view_bukti") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: clickViewBukti });
    } else if (info.menuItemId === "auto_apl02") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: autoClickViewBukti });
    } else if (info.menuItemId === "isi_oke") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: fillInputs });
    } else if (info.menuItemId === "centang_iya") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkOptions, args: ['iya'] });
    } else if (info.menuItemId === "centang_tidak") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkOptions, args: ['tidak'] });
    } else if (info.menuItemId === "isi_textarea") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: fillTextareas });
    } else if (info.menuItemId === "centang_ak02") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkMultipleColumns, args: [[0, 3, 4]] });
    } else if (info.menuItemId === "centang_dit") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkMultipleColumns, args: [[4, 5]] });
    } else if (info.menuItemId === "proses_ak06") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesAk06 });
    } else if (info.menuItemId === "pilih_tuk") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesPilihTuk });
    } else if (info.menuItemId === "save_tuk") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesSaveTuk });
    } else if (info.menuItemId === "auto_tuk") {
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: prosesAutoTuk });
    }
});

// --- DAFTAR FUNGSI INJEKSI ---

function fillInputs() {
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.value = 'oke';
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
}

function clickViewBukti() {
    const elements = document.querySelectorAll('button, a, input[type="button"], input[type="submit"]');
    elements.forEach(el => {
        const text = (el.innerText || el.value || '').trim().toLowerCase();
        if (text.includes('view bukti')) el.click();
    });

    setTimeout(() => {
        const btnTutup = Array.from(document.querySelectorAll('button')).find(
            btn => (btn.textContent || '').trim().toLowerCase() === 'tutup'
        );
        if (btnTutup) {
            btnTutup.click();
        }

        const x = 10;
        const y = window.innerHeight - 10;
        const elBackdrop = document.elementFromPoint(x, y);
        if (elBackdrop) {
            elBackdrop.click();
            elBackdrop.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: x, clientY: y }));
            elBackdrop.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: x, clientY: y }));
        }

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
        document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));

        setTimeout(() => {
            const btnSelanjutnya = Array.from(document.querySelectorAll('button')).find(
                btn => (btn.textContent || '').trim().toLowerCase() === 'selanjutnya' && btn.classList.contains('btn-primary')
            );
            
            if (btnSelanjutnya) {
                btnSelanjutnya.click();
            } else {
                console.log('Tombol Selanjutnya tidak ditemukan');
            }
        }, 1000);
        
    }, 1500);
}

function autoClickViewBukti() {
    function prosesSatuKali() {
        const elements = document.querySelectorAll('button, a, input[type="button"], input[type="submit"]');
        elements.forEach(el => {
            const text = (el.innerText || el.value || '').trim().toLowerCase();
            if (text.includes('view bukti')) el.click();
        });

        setTimeout(() => {
            const btnTutup = Array.from(document.querySelectorAll('button')).find(
                btn => (btn.textContent || '').trim().toLowerCase() === 'tutup'
            );
            if (btnTutup) {
                btnTutup.click();
            }

            const x = 10;
            const y = window.innerHeight - 10;
            const elBackdrop = document.elementFromPoint(x, y);
            if (elBackdrop) {
                elBackdrop.click();
                elBackdrop.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: x, clientY: y }));
                elBackdrop.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: x, clientY: y }));
            }

            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
            document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));

            setTimeout(() => {
                const btnSelanjutnya = Array.from(document.querySelectorAll('button')).find(
                    btn => (btn.textContent || '').trim().toLowerCase() === 'selanjutnya' && btn.classList.contains('btn-primary')
                );
                
                if (btnSelanjutnya) {
                    btnSelanjutnya.click();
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
            }, 1000);
        }, 1500);
    }
    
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
    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.value = 'Sudah terwakilkan saat observasi';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
    });
}

function checkMultipleColumns(indices) {
    const rows = document.querySelectorAll('tr');
    rows.forEach(row => {
        const checkboxes = row.querySelectorAll('input[type="checkbox"]');
        if (checkboxes.length >= 5) {
            indices.forEach(index => {
                if (checkboxes[index] && !checkboxes[index].checked) {
                    checkboxes[index].removeAttribute('disabled');
                    checkboxes[index].checked = true;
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
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        if (!cb.checked) {
            cb.removeAttribute('disabled');
            cb.checked = true;
            cb.dispatchEvent(new Event('change', { bubbles: true }));
            cb.dispatchEvent(new Event('click', { bubbles: true }));
        }
    });

    document.querySelectorAll('textarea').forEach(textarea => {
        textarea.value = '-';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
    });

    document.querySelectorAll('select').forEach(select => {
        if (select.options.length > 1) {
            select.selectedIndex = 1;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    const btnTypeButton = document.querySelector('button[type="button"]');
    if (btnTypeButton) {
        btnTypeButton.click();
    }
}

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
