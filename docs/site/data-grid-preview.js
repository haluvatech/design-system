/* Interactive DataGrid preview for Haluvatech UI docs */
(() => {
    const SAMPLE_ROWS = [
        { id: 1, version: 7, name: 'Templat Operasional v7', desc: 'Penambahan kolom zona & status kavling.', columns: 8, status: 'aktif', updated: '13 Des 2026, 11.27' },
        { id: 2, version: 6, name: 'Templat Kavling Kawasan', desc: 'Standar data kavling dan alamat wilayah.', columns: 5, status: 'arsip', updated: '10 Des 2026, 09.15' },
        { id: 3, version: 5, name: 'Templat Utilitas Jaringan', desc: 'Kapasitas listrik, air, dan pengelolaan limbah.', columns: 6, status: 'arsip', updated: '04 Des 2026, 14.40' },
        { id: 4, version: 4, name: 'Templat Aset Tetap', desc: 'Inventaris aset tetap & fasilitas umum.', columns: 6, status: 'arsip', updated: '28 Nov 2026, 16.05' },
        { id: 5, version: 3, name: 'Templat Lokasi Dasar', desc: '', columns: 4, status: 'arsip', updated: '19 Nov 2026, 10.22' },
        { id: 6, version: 2, name: 'Templat Tenant Tahunan', desc: 'Daftar penyewa aktif dan masa sewa.', columns: 7, status: 'arsip', updated: '08 Nov 2026, 08.50' },
    ];

    const ALL_COLUMNS = [
        { id: 'version', label: 'Versi', hideable: false },
        { id: 'name', label: 'Nama templat', hideable: false },
        { id: 'columns', label: 'Jumlah kolom', hideable: true },
        { id: 'status', label: 'Status', hideable: true },
        { id: 'updated', label: 'Terakhir diperbarui', hideable: true },
    ];

    window.dataGridPreview = function dataGridPreview() {
        return `<div class="dg-preview-host" style="width:100%;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--haluva-muted-text,#525d6d);">Coba tab, pencarian, atur kolom, urutkan, aksi baris, dan pagination:</span>
                <div style="display:inline-flex;gap:4px;" data-dg-modes>
                    <button type="button" class="haluva-button" data-variant="secondary" data-size="sm" data-dg-mode="data">Data</button>
                    <button type="button" class="haluva-button" data-variant="ghost" data-size="sm" data-dg-mode="empty">Kosong</button>
                    <button type="button" class="haluva-button" data-variant="ghost" data-size="sm" data-dg-mode="loading">Memuat</button>
                    <button type="button" class="haluva-button" data-variant="ghost" data-size="sm" data-dg-mode="error">Gagal</button>
                </div>
            </div>
            <div data-dg-mount></div>
        </div>`;
    };

    window.bindDataGridPreview = function bindDataGridPreview(root) {
        const mount = root.querySelector('[data-dg-mount]');
        if (!mount) return () => {};

        const state = {
            mode: 'data',
            tab: 'all',
            search: '',
            searchOpen: false,
            sort: { key: 'version', direction: 'desc' },
            visibleCols: ALL_COLUMNS.map((c) => c.id),
            selected: new Set(),
            page: 1,
            pageSize: 4,
            openMenu: null, // 'columns' | 'sort' | 'row-<id>'
        };

        const modeButtons = [...root.querySelectorAll('[data-dg-mode]')];
        modeButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                state.mode = btn.dataset.dgMode;
                state.page = 1;
                state.openMenu = null;
                modeButtons.forEach((b) => (b.dataset.variant = b === btn ? 'secondary' : 'ghost'));
                render();
            });
        });

        const esc = (s) =>
            String(s)
                .replaceAll('&', '&amp;')
                .replaceAll('<', '&lt;')
                .replaceAll('>', '&gt;')
                .replaceAll('"', '&quot;');

        function getFiltered() {
            if (state.mode !== 'data') return [];
            const q = state.search.trim().toLowerCase();
            let rows = SAMPLE_ROWS.filter((r) => {
                if (state.tab !== 'all' && r.status !== state.tab) return false;
                if (q && !`${r.name} ${r.desc} v${r.version}`.toLowerCase().includes(q)) return false;
                return true;
            });
            if (state.sort) {
                const { key, direction } = state.sort;
                const mul = direction === 'asc' ? 1 : -1;
                rows = [...rows].sort((a, b) => {
                    if (key === 'version' || key === 'columns') return (a[key] - b[key]) * mul;
                    return String(a[key]).localeCompare(String(b[key]), 'id') * mul;
                });
            }
            return rows;
        }

        function render() {
            const rows = getFiltered();
            const totalPages = Math.max(1, Math.ceil(rows.length / state.pageSize));
            if (state.page > totalPages) state.page = totalPages;
            const start = (state.page - 1) * state.pageSize;
            const pageRows = rows.slice(start, start + state.pageSize);
            const from = rows.length === 0 ? 0 : start + 1;
            const to = rows.length === 0 ? 0 : Math.min(start + state.pageSize, rows.length);
            const vis = new Set(state.visibleCols);
            const colSpan = 2 + state.visibleCols.length;
            const isSearchOpen = state.searchOpen || Boolean(state.search);

            const sortIcon = (key) => {
                if (state.sort?.key === key) {
                    return state.sort.direction === 'asc' ? '↑' : '↓';
                }
                return '↕';
            };

            const activeCount = SAMPLE_ROWS.filter((r) => r.status === 'aktif').length;
            const archiveCount = SAMPLE_ROWS.filter((r) => r.status === 'arsip').length;

            let bodyHtml = '';
            if (state.mode === 'loading') {
                bodyHtml = Array.from({ length: 4 })
                    .map(
                        () =>
                            `<tr class="haluva-data-grid__state-row">${Array.from({ length: colSpan })
                                .map(() => `<td><span class="haluva-skeleton" data-variant="line" style="display:block;height:14px;width:72%;"></span></td>`)
                                .join('')}</tr>`,
                    )
                    .join('');
            } else if (state.mode === 'error') {
                bodyHtml = `<tr class="haluva-data-grid__state-row"><td colspan="${colSpan}" class="haluva-data-grid__state-cell"><div class="haluva-data-grid__state-inner"><p class="haluva-data-grid__state-title">Data gagal dimuat</p><p class="haluva-data-grid__state-desc">Terjadi gangguan sementara. Silakan muat ulang daftar.</p><div class="haluva-data-grid__state-action"><button type="button" class="haluva-button" data-variant="secondary" data-size="sm" data-dg-retry>Coba lagi</button></div></div></td></tr>`;
            } else if (pageRows.length === 0) {
                const isSearch = Boolean(state.search || state.tab !== 'all');
                bodyHtml = `<tr class="haluva-data-grid__state-row"><td colspan="${colSpan}" class="haluva-data-grid__state-cell"><div class="haluva-data-grid__state-inner"><p class="haluva-data-grid__state-title">${isSearch ? 'Templat tidak ditemukan' : 'Belum ada templat'}</p><p class="haluva-data-grid__state-desc">${isSearch ? 'Coba gunakan kata kunci lain atau ubah filter.' : 'Buat templat pertama untuk menentukan struktur data.'}</p>${isSearch ? '<div class="haluva-data-grid__state-action"><button type="button" class="haluva-button" data-variant="secondary" data-size="sm" data-dg-reset-filter>Hapus filter</button></div>' : ''}</div></td></tr>`;
            } else {
                bodyHtml = pageRows
                    .map((r) => {
                        const checked = state.selected.has(r.id);
                        return `<tr class="${checked ? 'is-selected' : ''}">
                            <td class="haluva-data-grid__checkbox-col"><input type="checkbox" data-dg-check="${r.id}" ${checked ? 'checked' : ''} aria-label="Pilih ${esc(r.name)}"></td>
                            ${vis.has('version') ? `<td><span class="haluva-badge">v${r.version}</span></td>` : ''}
                            ${vis.has('name') ? `<td><span class="haluva-data-grid__cell-primary">${esc(r.name)}</span>${r.desc ? `<span class="haluva-data-grid__cell-secondary">${esc(r.desc)}</span>` : ''}</td>` : ''}
                            ${vis.has('columns') ? `<td class="haluva-data-grid__number">${r.columns} kolom</td>` : ''}
                            ${vis.has('status') ? `<td><span class="haluva-badge" data-variant="${r.status === 'aktif' ? 'success' : 'neutral'}">${r.status === 'aktif' ? 'Aktif' : 'Arsip'}</span></td>` : ''}
                            ${vis.has('updated') ? `<td style="white-space:nowrap;color:var(--haluva-muted-text,#525d6d);">${esc(r.updated)}</td>` : ''}
                            <td class="haluva-data-grid__actions">
                                <button type="button" class="haluva-data-grid__row-action-trigger" data-dg-row-menu="${r.id}"><span>Aksi</span><span>▾</span></button>
                            </td>
                        </tr>`;
                    })
                    .join('');
            }

            mount.innerHTML = `<div class="haluva-data-grid-root">
                <div class="haluva-data-grid__toolbar">
                    <div class="haluva-data-grid__toolbar-left">
                        <div class="haluva-data-grid__tabs" role="tablist" aria-label="Filter status">
                            ${[
                                ['all', 'Semua', SAMPLE_ROWS.length],
                                ['aktif', 'Aktif', activeCount],
                                ['arsip', 'Arsip', archiveCount],
                            ]
                                .map(
                                    ([val, label, cnt]) =>
                                        `<button type="button" role="tab" class="haluva-data-grid__tab" aria-selected="${state.tab === val}" data-dg-tab="${val}"><span>${label}</span><span class="haluva-data-grid__tab-count">${cnt}</span></button>`,
                                )
                                .join('')}
                        </div>
                    </div>
                    <div class="haluva-data-grid__toolbar-right">
                        <button type="button" class="haluva-data-grid__icon-btn" title="Atur kolom" aria-label="Atur kolom" data-dg-toggle-cols data-active="${state.visibleCols.length < ALL_COLUMNS.length}">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18M15 3v18"/></svg>
                        </button>
                        <button type="button" class="haluva-data-grid__icon-btn" title="Urutkan data" aria-label="Urutkan data" data-dg-cycle-sort data-active="${Boolean(state.sort)}">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 15 5 5 5-5M7 9l5-5 5 5"/></svg>
                        </button>
                        <div class="haluva-data-grid__search" data-open="${isSearchOpen}">
                            <div class="haluva-data-grid__search-box">
                                <button type="button" class="haluva-data-grid__search-trigger" title="Cari data" aria-label="Cari data" data-dg-search-open>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
                                </button>
                                <input type="search" class="haluva-data-grid__search-input" placeholder="Cari templat..." value="${esc(state.search)}" data-dg-search-input>
                                <button type="button" class="haluva-data-grid__search-clear" title="Tutup pencarian" aria-label="Tutup pencarian" data-dg-search-clear>×</button>
                            </div>
                        </div>
                        <button type="button" class="haluva-button" data-variant="primary" data-size="md" style="height:32px;">+ Buat versi baru</button>
                    </div>
                </div>
                ${
                    state.selected.size > 0
                        ? `<div class="haluva-data-grid__selection-bar"><div class="haluva-data-grid__selection-info"><span>${state.selected.size} data dipilih</span><button type="button" class="haluva-data-grid__filter-reset-link" data-dg-clear-sel>Batalkan pilihan</button></div><div class="haluva-data-grid__selection-actions"><button type="button" class="haluva-button" data-variant="secondary" data-size="sm">Ekspor terpilih</button></div></div>`
                        : ''
                }
                <div class="haluva-data-grid">
                    <div class="haluva-data-grid__scroll" role="region" aria-label="Contoh DataGrid" tabindex="0">
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col" class="haluva-data-grid__checkbox-col"><input type="checkbox" data-dg-check-all ${pageRows.length > 0 && pageRows.every((r) => state.selected.has(r.id)) ? 'checked' : ''} aria-label="Pilih semua"></th>
                                    ${vis.has('version') ? `<th scope="col"><button type="button" class="haluva-data-grid__sort-btn" data-dg-sort="version" data-active="${state.sort?.key === 'version'}"><span>Versi</span><span class="haluva-data-grid__sort-icon">${sortIcon('version')}</span></button></th>` : ''}
                                    ${vis.has('name') ? `<th scope="col"><button type="button" class="haluva-data-grid__sort-btn" data-dg-sort="name" data-active="${state.sort?.key === 'name'}"><span>Nama templat</span><span class="haluva-data-grid__sort-icon">${sortIcon('name')}</span></button></th>` : ''}
                                    ${vis.has('columns') ? `<th scope="col" class="haluva-data-grid__number"><button type="button" class="haluva-data-grid__sort-btn" data-dg-sort="columns" data-active="${state.sort?.key === 'columns'}"><span>Jumlah kolom</span><span class="haluva-data-grid__sort-icon">${sortIcon('columns')}</span></button></th>` : ''}
                                    ${vis.has('status') ? `<th scope="col">Status</th>` : ''}
                                    ${vis.has('updated') ? `<th scope="col"><button type="button" class="haluva-data-grid__sort-btn" data-dg-sort="updated" data-active="${state.sort?.key === 'updated'}"><span>Terakhir diperbarui</span><span class="haluva-data-grid__sort-icon">${sortIcon('updated')}</span></button></th>` : ''}
                                    <th scope="col" class="haluva-data-grid__actions">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>${bodyHtml}</tbody>
                        </table>
                    </div>
                    <footer class="haluva-data-grid__footer">
                        <div class="haluva-data-grid__pagination">
                            <div class="haluva-data-grid__pagination-summary">Menampilkan ${from}–${to} dari ${rows.length} data</div>
                            <div class="haluva-data-grid__pagination-controls">
                                <div class="haluva-data-grid__page-size">
                                    <label>Baris per halaman</label>
                                    <select class="haluva-data-grid__page-size-select" data-dg-pagesize>
                                        ${[4, 10, 25].map((n) => `<option value="${n}" ${state.pageSize === n ? 'selected' : ''}>${n}</option>`).join('')}
                                    </select>
                                </div>
                                <nav class="haluva-data-grid__page-nav" aria-label="Navigasi halaman">
                                    <button type="button" class="haluva-data-grid__page-btn" data-dg-page="${state.page - 1}" ${state.page <= 1 ? 'disabled' : ''}>‹</button>
                                    ${Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .map((p) => `<button type="button" class="haluva-data-grid__page-btn" data-dg-page="${p}" ${p === state.page ? 'aria-current="page"' : ''}>${p}</button>`)
                                        .join('')}
                                    <button type="button" class="haluva-data-grid__page-btn" data-dg-page="${state.page + 1}" ${state.page >= totalPages ? 'disabled' : ''}>›</button>
                                </nav>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>`;

            // Bind events
            mount.querySelectorAll('[data-dg-tab]').forEach((el) =>
                el.addEventListener('click', () => {
                    state.tab = el.dataset.dgTab;
                    state.page = 1;
                    render();
                }),
            );
            mount.querySelectorAll('[data-dg-sort]').forEach((el) =>
                el.addEventListener('click', () => {
                    const k = el.dataset.dgSort;
                    if (state.sort?.key !== k) state.sort = { key: k, direction: 'asc' };
                    else if (state.sort.direction === 'asc') state.sort = { key: k, direction: 'desc' };
                    else state.sort = null;
                    render();
                }),
            );
            mount.querySelector('[data-dg-cycle-sort]')?.addEventListener('click', () => {
                state.sort =
                    state.sort?.key === 'version' && state.sort.direction === 'desc'
                        ? { key: 'name', direction: 'asc' }
                        : { key: 'version', direction: 'desc' };
                render();
            });
            mount.querySelector('[data-dg-toggle-cols]')?.addEventListener('click', () => {
                state.visibleCols =
                    state.visibleCols.length === ALL_COLUMNS.length
                        ? ALL_COLUMNS.filter((c) => c.id !== 'updated').map((c) => c.id)
                        : ALL_COLUMNS.map((c) => c.id);
                render();
            });
            mount.querySelector('[data-dg-search-open]')?.addEventListener('click', () => {
                state.searchOpen = true;
                render();
                mount.querySelector('[data-dg-search-input]')?.focus();
            });
            const searchInput = mount.querySelector('[data-dg-search-input]');
            searchInput?.addEventListener('input', (e) => {
                state.search = e.target.value;
                state.page = 1;
                render();
                const next = mount.querySelector('[data-dg-search-input]');
                if (next) {
                    next.focus();
                    next.setSelectionRange(next.value.length, next.value.length);
                }
            });
            searchInput?.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    state.search = '';
                    state.searchOpen = false;
                    render();
                }
            });
            mount.querySelector('[data-dg-search-clear]')?.addEventListener('click', () => {
                state.search = '';
                state.searchOpen = false;
                render();
            });
            mount.querySelector('[data-dg-reset-filter]')?.addEventListener('click', () => {
                state.search = '';
                state.tab = 'all';
                state.searchOpen = false;
                render();
            });
            mount.querySelector('[data-dg-retry]')?.addEventListener('click', () => {
                state.mode = 'data';
                modeButtons.forEach((b) => (b.dataset.variant = b.dataset.dgMode === 'data' ? 'secondary' : 'ghost'));
                render();
            });
            mount.querySelector('[data-dg-pagesize]')?.addEventListener('change', (e) => {
                state.pageSize = Number(e.target.value);
                state.page = 1;
                render();
            });
            mount.querySelectorAll('[data-dg-page]').forEach((el) =>
                el.addEventListener('click', () => {
                    const p = Number(el.dataset.dgPage);
                    if (p >= 1 && p <= totalPages) {
                        state.page = p;
                        render();
                    }
                }),
            );
            mount.querySelectorAll('[data-dg-check]').forEach((el) =>
                el.addEventListener('change', () => {
                    const id = Number(el.dataset.dgCheck);
                    if (el.checked) state.selected.add(id);
                    else state.selected.delete(id);
                    render();
                }),
            );
            mount.querySelector('[data-dg-check-all]')?.addEventListener('change', (e) => {
                if (e.target.checked) pageRows.forEach((r) => state.selected.add(r.id));
                else pageRows.forEach((r) => state.selected.delete(r.id));
                render();
            });
            mount.querySelector('[data-dg-clear-sel]')?.addEventListener('click', () => {
                state.selected.clear();
                render();
            });
        }

        render();
        return () => {};
    };
})();
