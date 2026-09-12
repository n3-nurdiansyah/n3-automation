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

    // Mengirimkan array [0, 4] yang mewakili kolom ke-1 dan ke-5
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: checkMultipleColumns,
        args: [[0, 4]]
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