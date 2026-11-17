const workspaceIcons = {
    panel: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    chat: '<path d="M20 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 14-4Z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    file: '<path d="M6 3h8l4 4v14H6zm8 0v5h5M9 13h6m-6 4h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
    terminal: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    dots: '<path d="M5 12h.1m6.9 0h.1m6.9 0h.1"/>'
};

function workspaceIcon(name) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${workspaceIcons[name]}</svg>`;
}

const workspaceNavigation = [
    ['chat', 'Percakapan baru'],
    ['folder', 'Folder'],
    ['grid', 'Integrasi'],
    ['folder', 'Operasional'],
    ['folder', 'Dokumentasi'],
    ['folder', 'Riset']
];

function appShellPreview(variant, thumbnail = false) {
    const id = `workspace-${variant}-${thumbnail ? 'card' : 'preview'}`;
    const nav = (entries, offset = 0) => entries.map(([icon, label], i) =>
        `<button type="button" class="haluva-nav-item" data-workspace-nav${i + offset === 0 ? ' aria-current="page"' : ''}>${workspaceIcon(icon)}${label}</button>`).join('');
    const files = [['P', 'Panduan workspace', 'Dokumentasi internal'], ['D', 'Token desain', 'Design system'], ['R', 'Rencana rilis', 'Operasional']];
    return `<div class="haluva-app-shell workspace-preview${thumbnail ? ' workspace-thumbnail' : ''}" data-variant="${variant}">
        ${thumbnail ? '' : `<a class="haluva-shell__skip" href="#${id}">Langsung ke konten</a>`}
        <div class="haluva-shell__workspace">
            <aside class="haluva-shell__sidebar">
                <div class="haluva-shell__brand"><span><b class="workspace-monogram">H</b> Haluvatech</span>${workspaceIcon('panel')}</div>
                <nav class="haluva-shell__navigation" aria-label="Navigasi utama">
                    <label class="workspace-search">${workspaceIcon('search')}<input type="search" data-workspace-filter aria-label="Cari navigasi" placeholder="Cari navigasi…"></label>
                    ${nav(workspaceNavigation.slice(0, 3))}
                    <p class="workspace-group-label">Workspace</p>
                    ${nav(workspaceNavigation.slice(3), 3)}
                    <div class="workspace-sidebar-footer">
                        <div class="workspace-note"><strong>Mulai dengan workspace</strong><span>Siapkan folder pertama timmu.</span><progress value="25" max="100" aria-label="Progres penyiapan workspace"></progress></div>
                        <span class="workspace-account"><b class="workspace-monogram">AN</b> Andi Nusa</span>
                    </div>
                </nav>
            </aside>
            <div class="haluva-shell__page">
                ${variant === 'flat' ? `<header class="haluva-shell__workspace-heading"><strong data-workspace-heading>Percakapan baru</strong>${workspaceIcon('dots')}</header>` : ''}
                <div class="haluva-shell__main" id="${id}" tabindex="-1">
                    <div class="workspace-empty">
                        <span class="workspace-empty-icon">${workspaceIcon('file')}</span>
                        <strong data-workspace-title>Konten halaman</strong>
                        <p>Gunakan area ini untuk layar aplikasi. Konten bergulir di dalam workspace.</p>
                    </div>
                </div>
            </div>
            <aside class="haluva-shell__work-area" aria-label="Panel kerja">
                <div class="workspace-panel-heading"><span>${workspaceIcon('globe')} Panel kerja</span>${workspaceIcon('panel')}</div>
                <div class="workspace-panel-content">
                    <label class="workspace-search">${workspaceIcon('search')}<input type="search" data-workspace-filter aria-label="Cari alat dan sumber" placeholder="Cari alat dan sumber…"></label>
                    <p class="workspace-group-label">Alat</p>
                    <div class="workspace-list">
                        ${[['terminal', 'Terminal', 'Sesi terminal workspace'], ['globe', 'Browser', 'Sumber referensi workspace'], ['file', 'Catatan', 'Catatan yang dibagikan tim']].map(([icon, label, description]) => `<details data-workspace-entry><summary>${workspaceIcon(icon)}${label}</summary><p>${description}</p></details>`).join('')}
                    </div>
                    <p class="workspace-group-label">Sumber tim</p>
                    <div class="workspace-list">
                        ${files.map(([initial, label, group]) => `<div class="workspace-source" data-workspace-entry><b class="workspace-monogram">${initial}</b><span>${label}<small>${group}</small></span></div>`).join('')}
                    </div>
                </div>
            </aside>
        </div>
    </div>`;
}

function bindAppShellPreview(sample) {
    sample.querySelector('.haluva-shell__skip').addEventListener('click', event => {
        event.preventDefault();
        sample.querySelector('.haluva-shell__main').focus();
    });

    const nav = [...sample.querySelectorAll('[data-workspace-nav]')];
    nav.forEach(button => button.addEventListener('click', () => {
        nav.forEach(item => item.removeAttribute('aria-current'));
        button.setAttribute('aria-current', 'page');
        sample.querySelectorAll('[data-workspace-heading], [data-workspace-title]').forEach(title => {
            title.textContent = button.textContent;
        });
    }));
    for (const search of sample.querySelectorAll('[data-workspace-filter]')) {
        const region = search.closest('nav, .workspace-panel-content');
        search.addEventListener('input', () => {
            const query = search.value.trim().toLocaleLowerCase('id');
            for (const item of region.querySelectorAll('[data-workspace-nav], [data-workspace-entry]')) {
                item.hidden = !item.textContent.toLocaleLowerCase('id').includes(query);
            }
        });
    }

    const workspace = sample.querySelector('.workspace-preview');
    const fit = () => {
        const scale = sample.clientWidth / workspace.offsetWidth;
        if (scale > 0) workspace.style.setProperty('--workspace-preview-scale', scale);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(sample);
    fit();
    return () => observer.disconnect();
}

function wideAppShellPreview() {
    const metrics = [['Tiket masuk', '184'], ['Dalam antrean', '27'], ['Selesai', '157'], ['Respons pertama', '4 m 12 d']];
    const tickets = [
        ['#HT-1042', 'Pembayaran belum terkonfirmasi', 'WhatsApp', 'Ayu', 'Dalam antrean'],
        ['#HT-1041', 'Pembaruan alamat pengiriman', 'Email', 'Bagas', 'Ditangani'],
        ['#HT-1040', 'Permintaan salinan invoice', 'Live Chat', 'Dina', 'Selesai'],
        ['#HT-1039', 'Aktivasi akun workspace', 'Email', 'Ayu', 'Selesai']
    ];
    return `<div class="haluva-app-shell workspace-preview workspace-wide">
        <a class="haluva-shell__skip" href="#workspace-wide-main">Langsung ke konten</a>
        <header class="haluva-shell__header">
            <div class="workspace-account"><b class="workspace-monogram">H</b><strong>Haluvatech Omnichannel</strong></div>
            <div class="workspace-account"><b class="workspace-monogram">AN</b> Andi Nusa</div>
        </header>
        <div class="haluva-shell__body">
            <nav class="haluva-shell__rail" aria-label="Navigasi utama">
                <span class="haluva-nav-item" aria-current="page" title="Ringkasan">
                    <span class="haluva-nav-item__icon" aria-hidden="true">${workspaceIcon('grid')}</span>
                    <span class="haluva-nav-item__label">Ringkasan</span>
                </span>
            </nav>
            <div class="haluva-shell__frame">
                <div class="haluva-shell__page">
                    <div class="haluva-shell__heading">
                        <h2>Ringkasan operasional</h2>
                        <p>Pantau volume tiket dan aktivitas tim.</p>
                    </div>
                    <div class="haluva-shell__main" id="workspace-wide-main" tabindex="-1">
                        <dl class="workspace-wide-metrics">
                            ${metrics.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
                        </dl>
                        <section class="workspace-wide-tickets" aria-labelledby="workspace-wide-tickets">
                            <h3 id="workspace-wide-tickets">Tiket terbaru</h3>
                            <table>
                                <thead><tr>${['Tiket', 'Subjek', 'Kanal', 'Agen', 'Status'].map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
                                <tbody>${tickets.map(row => `<tr>${row.map((value, i) => i === 0 ? `<th scope="row">${value}</th>` : `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
                            </table>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
}
