// Muat daftar aksi & fungsi otomasi yang sama dengan popup
importScripts('actions.js');

const ROOT_ID = 'n3_automation';

// Buat menu klik kanan dari daftar ACTIONS, dikelompokkan per formulir
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.removeAll(() => {
        chrome.contextMenus.create({ id: ROOT_ID, title: 'N3 Automation', contexts: ['all'] });

        let lastGroup = null;
        for (const [key, a] of Object.entries(ACTIONS)) {
            if (lastGroup && a.group !== lastGroup) {
                chrome.contextMenus.create({
                    id: 'sep_' + key,
                    parentId: ROOT_ID,
                    type: 'separator',
                    contexts: ['all']
                });
            }
            lastGroup = a.group;

            chrome.contextMenus.create({
                id: key,
                parentId: ROOT_ID,
                title: `${a.group}  ·  ${a.label}`,
                contexts: ['all']
            });
        }
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (!tab || !ACTIONS[info.menuItemId]) return;
    runAction(info.menuItemId, tab.id).catch(err => console.warn('N3 Automation:', err.message));
});
