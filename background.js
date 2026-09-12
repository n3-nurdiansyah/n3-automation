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
        title: "✔ Centang Observasi & Tertulis AK02",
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
        chrome.scripting.executeScript({ target: { tabId: tab.id }, func: checkMultipleColumns, args: [[0, 4]] });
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

                        // Helper pencari elemen yang secara fisik terlihat di layar (bukan cuma di DOM)
                        const getVisibleElements = (selector) => {
                            return Array.from(document.querySelectorAll(selector)).filter(el => {
                                const rect = el.getBoundingClientRect();
                                return rect.width > 0 && rect.height > 0 && 
                                       rect.left >= 0 && rect.right <= (window.innerWidth || document.documentElement.clientWidth);
                            });
                        };

                        // Fungsi reusable untuk mencoba klik radio button sampai tombol Lanjut aktif
                        const tryClickRadioAndLanjut = (onSuccess) => {
                            let attempts = 0;
                            const interval = setInterval(() => {
                                attempts++;
                                
                                // Klik radio button HANYA baris pertama yang terlihat di layar
                                const radios = getVisibleElements('td.text-center div[style*="cursor: pointer"]');
                                if (radios.length > 0) {
                                    const r = radios[0];
                                    r.click();
                                    if(r.firstChild) r.firstChild.click();
                                    r.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                                    r.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                                }

                                // Cari tombol Lanjut
                                const btnLanjut = getVisibleElements('button').find(
                                    btn => (btn.textContent || '').trim().includes('Lanjut') && btn.classList.contains('btn-primary')
                                );

                                // Cek apakah tombol Lanjut sudah bisa diklik (tidak disabled)
                                if (btnLanjut && !btnLanjut.disabled && !btnLanjut.classList.contains('disabled') && !btnLanjut.hasAttribute('disabled')) {
                                    clearInterval(interval);
                                    btnLanjut.click();
                                    setTimeout(onSuccess, 1500); // jeda 1.5 detik untuk animasi pindah step
                                } else if (attempts > 30) {
                                    clearInterval(interval);
                                    console.log('Timeout menunggu tombol Lanjut aktif');
                                }
                            }, 500);
                        };

                        setTimeout(() => {
                            // 3 & 4. Klik div radio pertama lalu Lanjut
                            tryClickRadioAndLanjut(() => {
                                
                                // 5 & 6. Klik div radio kedua lalu Lanjut
                                tryClickRadioAndLanjut(() => {
                                    
                                    // 7. Klik Simpan pertama (di dalam popup)
                                    const btnSimpan1 = getVisibleElements('button.btn-success').find(btn => btn.innerHTML.includes('fa-save'));
                                    if (btnSimpan1) btnSimpan1.click();

                                    // 8. Klik Simpan terakhir (biasanya di form utama)
                                    // Menunggu 2.5 detik untuk animasi popup menutup
                                    setTimeout(() => {
                                        let attemptsSimpan = 0;
                                        const intervalSimpan = setInterval(() => {
                                            attemptsSimpan++;
                                            const btnSimpan2 = getVisibleElements('button.btn-success').find(
                                                btn => (btn.textContent || '').trim() === 'Simpan' && !btn.innerHTML.includes('fa-save')
                                            );
                                            
                                            // Cek kalau tombol ada dan tidak disabled
                                            if (btnSimpan2 && !btnSimpan2.disabled && !btnSimpan2.classList.contains('disabled')) {
                                                clearInterval(intervalSimpan);
                                                btnSimpan2.click();
                                                
                                                setTimeout(() => {
                                                    console.log('Proses Keseluruhan Auto APL02 Selesai!');
                                                }, 500);
                                            } else if (attemptsSimpan > 20) {
                                                // Timeout 10 detik
                                                clearInterval(intervalSimpan);
                                                console.log('Timeout menunggu tombol Simpan terakhir');
                                            }
                                        }, 500);
                                    }, 2500); // jeda awal 2.5 detik khusus untuk loading/animasi penutup popup
                                });
                            });
                        }, 1500); 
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
