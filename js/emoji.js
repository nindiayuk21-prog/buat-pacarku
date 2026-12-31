// ganti emoji biasa jadi emoji iPhone (Apple style) di semua device
const APPLE_EMOJI_BASE = 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/';

const APPLE_EMOJI_MAP = {
    '💙': '1f499',
    '💗': '1f497',
    '🤍': '1f90d',
    '🩵': '1fa75',
    '👀': '1f440',
    '😆': '1f606',
    '😚': '1f61a',
    '💌': '1f48c',
    '🥹': '1f979',
    '😭': '1f62d',
    '🤏': '1f90f',
    '🙄': '1f644',
    '😤': '1f624',
    '👉': '1f449',
    '✨': '2728',
    '🥳': '1f973',
    '👋': '1f44b',
    '🤗': '1f917'
};

const EMOJI_KEYS = Object.keys(APPLE_EMOJI_MAP).sort(function (a, b) {
    return b.length - a.length;
});
const EMOJI_REGEX = new RegExp('(' + EMOJI_KEYS.map(function (k) {
    return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}).join('|') + ')', 'g');

function createAppleEmojiImg(char) {
    const code = APPLE_EMOJI_MAP[char];
    const img = document.createElement('img');
    img.src = APPLE_EMOJI_BASE + code + '.png';
    img.alt = char;
    img.className = 'apple-emoji';
    img.draggable = false;
    // kalau lagi offline, balikin jadi emoji biasa biar gak pecah
    img.onerror = function () {
        img.replaceWith(document.createTextNode(char));
    };
    return img;
}

function replaceEmojisInNode(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
        const text = root.nodeValue;
        if (!text || !EMOJI_REGEX.test(text)) return;
        EMOJI_REGEX.lastIndex = 0;

        const frag = document.createDocumentFragment();
        let lastIndex = 0;
        let match;
        while ((match = EMOJI_REGEX.exec(text)) !== null) {
            if (match.index > lastIndex) {
                frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }
            frag.appendChild(createAppleEmojiImg(match[0]));
            lastIndex = match.index + match[0].length;
        }
        if (lastIndex < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        if (root.parentNode) {
            root.parentNode.replaceChild(frag, root);
        }
        return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const tag = root.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IMG') return;

    const children = Array.prototype.slice.call(root.childNodes);
    children.forEach(function (child) {
        replaceEmojisInNode(child);
    });
}

function initAppleEmoji() {
    replaceEmojisInNode(document.body);

    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
            if (m.type === 'characterData') {
                replaceEmojisInNode(m.target);
            } else if (m.addedNodes && m.addedNodes.length) {
                m.addedNodes.forEach(function (node) {
                    replaceEmojisInNode(node);
                });
            }
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });
}
