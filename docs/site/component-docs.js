const fieldExamples = {
    input: [
        { kind: 'input', name: 'workspace', label: 'Nama workspace', value: 'Studio Nusantara', maxlength: 32 },
        { kind: 'input', name: 'search', label: 'Cari kontak', placeholder: 'Cari nama atau email', leading: { path: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>' } },
        { kind: 'input', name: 'url', label: 'Alamat workspace', value: 'studio-nusantara', trailing: '.haluva.tech' },
        { kind: 'input', name: 'budget', label: 'Anggaran', value: '500000', inputmode: 'numeric', leading: 'Rp' },
        { kind: 'input', name: 'billing', label: 'Email penagihan', value: 'billing@studio', type: 'email', error: 'Masukkan alamat email lengkap.' },
        { kind: 'input', name: 'workspace_id', label: 'ID workspace', value: 'ws_nusantara', disabled: true }
    ],
    select: [
        { kind: 'select', name: 'role', label: 'Peran', options: [['editor', 'Editor'], ['admin', 'Admin'], ['viewer', 'Viewer']] },
        { kind: 'select', name: 'language', label: 'Bahasa', leading: { path: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>' }, options: [['id', 'Indonesia'], ['en', 'English']], hint: 'Bahasa yang tampil di workspace.' },
        { kind: 'select', name: 'period', label: 'Periode rekap', trailing: 'WIB', options: [['morning', 'Pagi'], ['evening', 'Sore']] },
        { kind: 'select', name: 'workspace', label: 'Workspace', options: [['studio', 'Studio Nusantara']], disabled: true }
    ],
    textarea: [
        { kind: 'textarea', name: 'note', label: 'Catatan', rows: 3, placeholder: 'Tambahkan catatan' },
        { kind: 'textarea', name: 'description', label: 'Deskripsi workspace', rows: 3, value: 'Ruang kerja tim operasional.', hint: 'Deskripsi ini dapat dilihat anggota workspace.' },
        { kind: 'textarea', name: 'archive', label: 'Catatan arsip', rows: 2, value: 'Catatan dari workspace yang diarsipkan.', disabled: true }
    ]
};
fieldExamples.input.splice(4, 0,
    { kind: 'input', name: 'verified_email', label: 'Email terverifikasi', value: 'tim@haluva.tech', type: 'email', readonly: true, trailing: { path: '<path d="m20 6-11 11-5-5"/>' } },
    [
        { kind: 'select', name: 'country_code', label: 'Kode negara', autocomplete: 'tel-country-code', options: [{ group: 'Asia Tenggara', items: [['+62', 'Indonesia (+62)', '+62'], ['+60', 'Malaysia (+60)', '+60'], ['+65', 'Singapura (+65)', '+65']] }, { group: 'Asia Timur', items: [['+81', 'Jepang (+81)', '+81'], ['+82', 'Korea Selatan (+82)', '+82']] }] },
        { kind: 'input', name: 'phone', label: 'Nomor telepon', type: 'tel', autocomplete: 'tel-national', placeholder: '812 3456 7890' }
    ]
);
fieldExamples.select.push(fieldExamples.input.find(Array.isArray));

const escapeExample = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const fieldComponentNames = { input: 'Input', select: 'Select', textarea: 'Textarea' };

function renderFieldExample(field, format) {
    if (Array.isArray(field)) {
        const attr = format === 'react' ? 'className' : 'class';
        return `<div ${attr}="haluva-field-row">\n${field.map(item => renderFieldExample(item, format)).join('\n').replace(/^/gm, '  ')}\n</div>`;
    }
    const { kind, name, label, value, options, hint, error, leading, trailing, ...native } = field;
    const react = format === 'react';
    const html = format === 'html';
    const id = 'example-' + name;
    const affix = content => typeof content === 'string' ? escapeExample(content) :
        `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${react ? 'strokeWidth' : 'stroke-width'}="2" ${react ? 'strokeLinecap' : 'stroke-linecap'}="round" ${react ? 'strokeLinejoin' : 'stroke-linejoin'}="round">${content.path}</svg>`;
    const attribute = ([key, val]) => {
        const reactNames = { maxlength: 'maxLength', inputmode: 'inputMode', autocomplete: 'autoComplete', readonly: 'readOnly' };
        const attr = react ? reactNames[key] ?? key : key;
        return val === true ? attr : react && typeof val === 'number' ? `${attr}={${val}}` : `${attr}="${escapeExample(val)}"`;
    };
    const attributes = { name, ...native };
    if (value != null && (kind === 'input' || (react && kind === 'textarea'))) attributes[react ? 'defaultValue' : 'value'] = value;
    const initial = options?.[0]?.items?.[0]?.[0] ?? options?.[0]?.[0];
    if (react && options) attributes.defaultValue = initial;
    if (html && native.autocomplete === 'tel-national') attributes.autocomplete = 'off';
    if (html) {
        if (hint || error) attributes['aria-describedby'] = [hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ');
        if (error) attributes['aria-invalid'] = 'true';
        Object.assign(attributes, { class: 'haluva-control', id });
    } else {
        attributes.label = label;
        if (hint) attributes.hint = hint;
        if (error) attributes.error = error;
    }
    const affixes = Object.entries({ leading, trailing }).filter(([, content]) => content != null);
    const props = Object.entries(attributes).map(attribute);
    if (react) props.push(...affixes.map(([side, content]) => typeof content === 'string'
        ? attribute([side, content]) : `${side}={${affix(content)}}`));
    const tag = html ? kind : react ? fieldComponentNames[kind] : 'x-haluva::' + kind;
    const optionMarkup = ([key, text, display]) => `<option value="${escapeExample(key)}"${display ? ` data-display="${escapeExample(display)}"` : ''}${!react && key === initial ? ' selected' : ''}>${escapeExample(text)}</option>`;
    const children = options
        ? options.map(option => option.items
            ? `  <optgroup label="${escapeExample(option.group)}">\n${option.items.map(item => '    ' + optionMarkup(item)).join('\n')}\n  </optgroup>`
            : '  ' + optionMarkup(option)).join('\n')
        : !react && kind === 'textarea' && value ? escapeExample(value) : '';
    const slots = !html && !react ? affixes.map(([side, content]) => `  <x-slot:${side}>${affix(content)}</x-slot:${side}>`) : [];
    const body = [...slots, children].filter(Boolean).join('\n');
    const control = html && kind === 'input' ? `<input ${props.join(' ')}>`
        : body ? `<${tag} ${props.join(' ')}>${options || slots.length ? '\n' + body + '\n' : body}</${tag}>`
        : html ? `<${tag} ${props.join(' ')}></${tag}>` : `<${tag} ${props.join(' ')} />`;
    if (!html) return control;

    const adornment = content => content == null ? '' : `<span class="haluva-control-affix">${affix(content)}</span>`;
    const fieldControl = kind === 'select' ? `<div class="haluva-select">${control}</div>` : control;
    const groupedControl = affixes.length ? `<div class="haluva-control-group">${adornment(leading)}${fieldControl}${adornment(trailing)}</div>` : fieldControl;
    return `<div class="haluva-field">
        <label class="haluva-text" data-variant="label" for="${id}">${escapeExample(label)}</label>
        ${groupedControl}
        ${hint ? `<p class="haluva-text" data-variant="caption" data-muted id="${id}-hint">${escapeExample(hint)}</p>` : ''}
        ${error ? `<p class="haluva-text haluva-field__error" data-variant="caption" id="${id}-error">${escapeExample(error)}</p>` : ''}
    </div>`;
}

function renderFieldExamples(examples, format) {
    const body = examples.map(field => renderFieldExample(field, format)).join('\n');
    if (format === 'html') return `<div class="detail-form-card">${body}</div>`;
    if (format === 'blade') return body;
    return `export default function Example() {\n  return (\n    <>\n${body.replace(/^/gm, '      ')}\n    </>\n  );\n}`;
}

function renderDetailCode(element, source) {
    element.replaceChildren();
    const pattern = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(import|from|export|const|return|true|false)\b|(<\/?[\w:-]+)|\b(\d+)\b/g;
    source.split('\n').forEach((line, i, lines) => {
        const row = document.createElement('span');
        row.className = 'detail-code-line';
        const number = document.createElement('span');
        number.className = 'detail-code-number';
        number.setAttribute('aria-hidden', 'true');
        number.textContent = i + 1;
        const code = document.createElement('span');
        let offset = 0;
        for (const match of line.matchAll(pattern)) {
            code.append(line.slice(offset, match.index));
            const token = document.createElement('span');
            token.className = match[1] ? 'code-string' : match[2] ? 'code-keyword' : 'code-value';
            token.textContent = match[0];
            code.append(token);
            offset = match.index + match[0].length;
        }
        code.append(line.slice(offset));
        row.append(number, code);
        element.append(row);
        if(i < lines.length-1)element.append('\n');
    });
}

const componentDocumentation = {
  "app-shell": [
    "AppShell",
    "<AppShell brand=\"Haluvatech\" heading={<h1>Tiket</h1>}>\n  <p>Daftar tiket workspace.</p>\n</AppShell>",
    "<x-haluva::app-shell>\n    <x-slot:brand>Haluvatech</x-slot:brand>\n    <x-slot:heading><h1>Tiket</h1></x-slot:heading>\n    <p>Daftar tiket workspace.</p>\n</x-haluva::app-shell>",
    [
      "Dashboard yang memerlukan ruang horizontal untuk tabel, metrik, atau panel data.",
      "Gunakan rail ikon agar navigasi tetap dekat dan konten mendapat ruang lebih luas."
    ],
    "Gunakan layout sederhana untuk halaman publik dengan satu fokus.",
    "Isi navigasi desktop dan mobile jika pengguna perlu berpindah halaman.",
    [
      "brand · Identitas di header",
      "navigation, mobileNavigation · Navigasi masing-masing ukuran layar",
      "heading · Judul dan konteks halaman"
    ]
  ],
  "nav-item": [
    "NavItem",
    "<NavItem href=\"/tickets\" active>Tiket</NavItem>",
    "<x-haluva::nav-item href=\"/tickets\" active>Tiket</x-haluva::nav-item>",
    [
      "Tautan dalam sidebar yang menunjukkan halaman aktif."
    ],
    "Gunakan Button untuk menjalankan aksi tanpa pindah halaman.",
    "Isi label yang bermakna walaupun ikon ditampilkan.",
    [
      "href · Tujuan tautan",
      "active · Menandai halaman aktif",
      "icon · Ikon opsional di React"
    ]
  ],
  "data-grid": [
    "DataGrid",
    "<DataGrid\n  label=\"Daftar Templat\"\n  toolbar={\n    <DataGridToolbar\n      left={<DataGridTabs tabs={tabs} value={tab} onChange={setTab} />}\n      right={\n        <>\n          <DataGridFilter groups={filterGroups} value={filters} onChange={setFilters} />\n          <DataGridColumnVisibility columns={columns} visibleColumns={visible} onChange={setVisible} />\n          <DataGridSort options={sortOptions} value={sort} onChange={setSort} />\n          <DataGridSearch value={query} onChange={setQuery} placeholder=\"Cari...\" />\n          <Button variant=\"primary\">Buat baru</Button>\n        </>\n      }\n    />\n  }\n  footer={<DataGridPagination page={page} pageSize={pageSize} totalItems={total} onPageChange={setPage} onPageSizeChange={setPageSize} />}\n>\n  <thead><tr><DataGridSortHeader sortKey=\"name\" sort={sort} onSortChange={setSort}>Nama</DataGridSortHeader><th scope=\"col\" className=\"haluva-data-grid__actions\">Aksi</th></tr></thead>\n  <tbody><tr><td>Templat v1</td><td className=\"haluva-data-grid__actions\"><DataGridRowActions items={rowActions} /></td></tr></tbody>\n</DataGrid>",
    "<x-haluva::data-grid label=\"Tiket\">\n    <thead><tr><th scope=\"col\">Kontak</th><th scope=\"col\">Status</th></tr></thead>\n    <tbody><tr><td>Ayu</td><td>Terbuka</td></tr></tbody>\n    <x-slot:footer>1 tiket</x-slot:footer>\n</x-haluva::data-grid>",
    [
      "Daftar operasional yang perlu dibandingkan lintas kolom.",
      "Tabel dengan toolbar terstruktur: tab/judul, filter bertingkat, atur kolom, pengurutan, pencarian ekspansif, aksi baris, dan pagination."
    ],
    "Pilih daftar sederhana untuk konten yang hanya punya satu atau dua atribut.",
    "Gunakan header kolom native, tombol ikon ber-tooltip, dan portal dropdown agar tidak terpotong scroll horizontal. Seluruh label dapat dilokalkan.",
    [
      "label · Nama area tabel untuk screen reader",
      "toolbar · Slot toolbar di atas border tabel (DataGridToolbar)",
      "activeFilters, selectionBar · Baris chip filter aktif dan seleksi massal opsional",
      "density · compact, default, atau comfortable",
      "stickyHeader · Menjaga header tabel tetap terlihat saat scroll vertikal",
      "footer · Footer dan DataGridPagination terintegrasi di dalam border tabel",
      "Komponen pendukung · DataGridTabs, DataGridTitle, DataGridFilter, DataGridColumnVisibility, DataGridSort, DataGridSortHeader, DataGridSearch, DataGridRowActions, DataGridEmptyRow, DataGridLoadingRows, DataGridErrorRow, DataGridPagination"
    ]
  ],
  "badge": [
    "Badge",
    "<Badge variant=\"success\">Aktif</Badge>",
    "<x-haluva::badge variant=\"success\">Aktif</x-haluva::badge>",
    [
      "Status atau kategori yang perlu cepat dipindai."
    ],
    "Gunakan Button atau kontrol lain jika label harus bisa diklik.",
    "Tulis nama status supaya artinya terbaca tanpa mengandalkan warna.",
    [
      "variant · neutral, success, warning, danger, atau info"
    ]
  ],
  "separator": [
    "Separator",
    "<Separator label=\"atau\" />",
    "<x-haluva::separator>atau</x-haluva::separator>",
    [
      "Memisahkan kelompok aksi atau bagian dalam panel."
    ],
    "Gunakan heading untuk bagian yang perlu ditemukan lewat navigasi heading.",
    "Beri nama aksesibel ketika separator membawa makna.",
    [
      "orientation · horizontal atau vertical",
      "decorative · Mengatur semantik pemisah",
      "label / slot · Teks pada pemisah horizontal"
    ]
  ],
  "skeleton": [
    "Skeleton",
    "<div role=\"status\" aria-label=\"Memuat tiket\">\n  <Skeleton variant=\"circle\" />\n  <Skeleton />\n</div>",
    "<div role=\"status\" aria-label=\"Memuat tiket\">\n    <x-haluva::skeleton variant=\"circle\" />\n    <x-haluva::skeleton />\n</div>",
    [
      "Data sedang dimuat dan ukuran elemen akhirnya sudah diketahui."
    ],
    "Gunakan Empty State setelah daftar selesai dimuat dan hasilnya kosong.",
    "Sediakan satu pesan status pada wadah. Bentuk Skeleton bersifat dekoratif.",
    [
      "variant · line atau circle",
      "--haluva-skeleton-width · Lebar placeholder",
      "--haluva-skeleton-height · Tinggi garis"
    ]
  ],
  "empty-state": [
    "EmptyState",
    "<EmptyState title=\"Belum ada tiket\" description=\"Tiket baru akan muncul di sini.\" framed />",
    "<x-haluva::empty-state framed>\n    Belum ada tiket\n    <x-slot:description>Tiket baru akan muncul di sini.</x-slot:description>\n</x-haluva::empty-state>",
    [
      "Daftar kosong atau pencarian tidak menemukan hasil."
    ],
    "Saat proses muat berlangsung, gunakan Skeleton. Untuk kegagalan, jelaskan error dan aksi ulang.",
    "Pilih level judul sesuai struktur halaman dan beri nama aksi yang spesifik.",
    [
      "title / slot · Judul",
      "description · Penjelasan singkat",
      "icon, action · Konten opsional",
      "framed · Tambahkan wadah bergaris"
    ]
  ],
  "tabs": [
    "Tabs",
    "<Tabs\n    value={activeTab}\n    onChange={setActiveTab}\n    tabs={[\n        { value: 'all', label: 'Semua', count: 58 },\n        { value: 'active', label: 'Aktif', count: 12 },\n        { value: 'archived', label: 'Arsip', count: 46 },\n    ]}\n/>",
    "<div class=\"haluva-tabs\">\n    <div class=\"haluva-tabs__list\" role=\"tablist\">\n        <button type=\"button\" class=\"haluva-tabs__item\" role=\"tab\" aria-selected=\"true\">Semua <span class=\"haluva-tabs__count\">58</span></button>\n        <button type=\"button\" class=\"haluva-tabs__item\" role=\"tab\" aria-selected=\"false\">Aktif <span class=\"haluva-tabs__count\">12</span></button>\n    </div>\n</div>",
    [
      "Navigasi antar sub-halaman atau bagian utama di atas konten.",
      "Pemisah hierarki dari filter segmented di dalam DataGrid."
    ],
    "Untuk filter cepat di dalam toolbar tabel, gunakan DataGridTabs.",
    "Mendukung navigasi keyboard (ArrowLeft, ArrowRight, Home, End), mode tautan (href), serta slot trailing opsional.",
    [
      "tabs · Daftar { value, label, count?, icon?, href?, disabled? }",
      "value · Nilai tab aktif",
      "onChange · Handler pergantian tab",
      "trailing · Konten opsional di sisi kanan (misal badge status)",
      "ariaLabel · Label aksesibilitas navigasi"
    ]
  ],
  "card": [
    "Card",
    "<Card header=\"Profil workspace\">Kelola informasi workspace.</Card>",
    "<x-haluva::card>\n    <x-slot:header>Profil workspace</x-slot:header>\n    Kelola informasi workspace.\n</x-haluva::card>",
    [
      "Mengelompokkan konten, judul, dan aksi yang berkaitan."
    ],
    "Gunakan section biasa kalau pengelompokan visual sudah jelas.",
    "Tambahkan heading semantik di header jika kartu memiliki judul bagian.",
    [
      "header, footer · Bagian opsional",
      "children / slot · Konten utama"
    ]
  ],
  "button": [
    "Button",
    "<Button variant=\"primary\" type=\"submit\">Simpan</Button>",
    "<x-haluva::button variant=\"primary\" type=\"submit\">Simpan</x-haluva::button>",
    [
      "Menjalankan aksi seperti menyimpan, membatalkan, atau menghapus."
    ],
    "Gunakan tautan ketika tujuannya membuka halaman lain.",
    "Beri label aksi yang jelas. Gunakan type submit untuk pengiriman form.",
    [
      "variant · primary, secondary, ghost, atau destructive",
      "size · sm, md, atau lg",
      "block · Mengisi lebar yang tersedia"
    ]
  ],
  "input": [
    "Input",
    null,
    null,
    [
      "Mengisi nilai singkat seperti nama, email, atau nomor."
    ],
    "Gunakan Textarea jika jawabannya perlu beberapa baris.",
    "Sediakan label yang tetap terlihat. Di sisi kanan, urutkan nilai, teks tambahan, lalu ikon. Di sisi kiri, sesuaikan urutan dengan konteks, misalnya ikon pencarian sebelum teks atau prefiks Rp sebelum angka.",
    [
      "label · Nama field",
      "hint, error · Panduan atau pesan validasi",
      "type, required, disabled · Atribut input native",
      "leading, trailing · Ikon atau teks sebelum dan sesudah nilai"
    ]
  ],
  "select": [
    "Select",
    null,
    null,
    [
      "Memilih satu nilai dari daftar opsi tetap."
    ],
    "Untuk dua pilihan on/off yang segera berlaku, gunakan Switch.",
    "Berikan label yang jelas. Gunakan optgroup untuk memberi nama kategori dan letakkan teks tambahan sebelum chevron di sisi kanan.",
    [
      "label · Nama field",
      "hint, error · Panduan atau pesan validasi",
      "children / slot · Elemen option dan optgroup",
      "leading, trailing · Ikon atau teks tambahan"
    ]
  ],
  "checkbox": [
    "Checkbox",
    "<Checkbox name=\"notifications\" value=\"1\" label=\"Notifikasi tiket\" defaultChecked />",
    "<x-haluva::checkbox name=\"notifications\" value=\"1\" checked>Notifikasi tiket</x-haluva::checkbox>",
    [
      "Memilih satu atau beberapa opsi yang akan disimpan bersama form.",
      "Memilih beberapa baris dalam tabel."
    ],
    "Gunakan Switch untuk pengaturan yang langsung berlaku.",
    "Beri label unik pada tiap pilihan. Gunakan indeterminate untuk status terpilih sebagian.",
    [
      "label / slot · Nama pilihan",
      "variant · plain atau card",
      "indeterminate · Status sebagian pada React; properti DOM pada Blade"
    ]
  ],
  "switch": [
    "Switch",
    "<Switch name=\"digest\" label=\"Ringkasan mingguan\" defaultChecked />",
    "<x-haluva::switch name=\"digest\" checked>Ringkasan mingguan</x-haluva::switch>",
    [
      "Pengaturan hidup atau mati yang langsung berlaku."
    ],
    "Gunakan Checkbox untuk pilihan yang baru disimpan saat form dikirim.",
    "Labelkan pengaturannya, misalnya Ringkasan mingguan. Space mengubah status.",
    [
      "label / slot · Nama pengaturan",
      "placement · start atau end",
      "checked · Keadaan awal atau terkontrol"
    ]
  ],
  "textarea": [
    "Textarea",
    null,
    null,
    [
      "Catatan, deskripsi, atau jawaban yang bisa terdiri dari beberapa baris."
    ],
    "Pilih Input untuk nilai singkat yang hanya memerlukan satu baris.",
    "Tetapkan label dan jelaskan batas karakter bila ada.",
    [
      "label · Nama field",
      "rows · Tinggi awal dalam baris",
      "hint, error · Panduan atau pesan validasi"
    ]
  ],
  "text": [
    "Text",
    "<Text as=\"h2\" variant=\"title\">Aktivitas terbaru</Text>",
    "<x-haluva::text as=\"h2\" variant=\"title\">Aktivitas terbaru</x-haluva::text>",
    [
      "Menerapkan skala tipografi yang konsisten untuk isi, judul, dan caption."
    ],
    "Gunakan elemen kontrol yang sesuai untuk teks yang menjalankan aksi.",
    "Tentukan elemen lewat as sesuai hierarki. Varian mengatur tampilan.",
    [
      "as · Elemen HTML",
      "variant · body, caption, label, title, atau display",
      "muted · Teks sekunder"
    ]
  ],
  "theme-tokens": [
    null,
    ".workspace-theme {\n  --haluva-surface: #ffffff;\n  --haluva-text-color: #0a0a0a;\n  --haluva-action: #b18a45;\n  --haluva-on-action: #191c1b;\n}",
    null,
    [
      "Menyatukan warna dan tipografi komponen dalam satu tema produk."
    ],
    "Hindari mengganti token global jika kebutuhan warna hanya berlaku untuk satu elemen.",
    "Periksa kontras teks dalam mode terang dan gelap.",
    [
      "--haluva-surface · Permukaan komponen",
      "--haluva-text-color · Warna teks",
      "--haluva-action, --haluva-on-action · Warna tombol primary dan teksnya"
    ]
  ]
};

for (const variant of ['flat', 'inset']) {
    const heading = variant === 'flat' ? ' heading={<strong>Percakapan baru</strong>}' : '';
    const bladeHeading = variant === 'flat' ? '  <x-slot:heading><strong>Percakapan baru</strong></x-slot:heading>\n' : '';
    componentDocumentation['app-shell-' + variant] = [
        'AppShell',
        `<AppShell variant="${variant}" brand="Haluvatech"${heading}
  navigation={<a href="/percakapan">Percakapan</a>}
  workArea={<section><h2>Panel kerja</h2><p>Sumber tim</p></section>}
>
  <h1>Konten halaman</h1>
</AppShell>`,
        `<x-haluva::app-shell variant="${variant}">
  <x-slot:brand>Haluvatech</x-slot:brand>
${bladeHeading}  <x-slot:navigation><a href="/percakapan">Percakapan</a></x-slot:navigation>
  <x-slot:workArea><section><h2>Panel kerja</h2><p>Sumber tim</p></section></x-slot:workArea>
  <h1>Konten halaman</h1>
</x-haluva::app-shell>`,
        [variant === 'flat'
            ? 'Workspace dengan area yang menyatu dan pemisah tipis.'
            : 'Workspace yang memerlukan batas visual yang jelas di sekitar konten dan panel kerja.'],
        'Gunakan layout yang lebih sederhana untuk halaman publik dengan satu fokus.',
        'Beri nama yang spesifik pada navigasi dan panel kerja. Pada layar sempit, panel tersusun vertikal.',
        ['variant · flat atau inset', 'brand, navigation, sidebarFooter · Identitas, navigasi mandiri-scroll, dan footer profil di bawah sidebar',
            'sidebarCollapsed, onSidebarCollapsedChange · Kontrol ciutkan/perluas sidebar di area brand',
            'breadcrumbs, heading, actions · Breadcrumb/header sejajar 56px dan aksi global area utama',
            'mobileOpen, onMobileOpenChange · Drawer navigasi mobile (< 1024px)',
            'workArea, workAreaLabel · Isi dan nama panel kerja']
    ];
}

let clearDetailSelects;
let clearWorkspacePreview;
function renderComponentDetail(item, revision) {
    clearDetailSelects?.();
    clearWorkspacePreview?.();
    const [category, categoryLabel, name, description, preview] = item;
    const componentSlug = slug(name);
    const affect = affectComponents.get(componentSlug);
    const shellVariant = componentSlug === 'app-shell-flat' ? 'flat' : componentSlug === 'app-shell-inset' ? 'inset' : componentSlug === 'app-shell' ? 'wide' : null;
    const [exportName, reactExample, bladeExample, when, avoid, accessibility, props] = affect ? [affect.primary, null, null, [affect.description], "", "", []] : componentDocumentation[componentSlug];
    const detail = document.getElementById('component-detail');
    detail.innerHTML = `
        <nav class="detail-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Komponen</a><span aria-hidden="true">›</span>
            <a id="detail-category"></a><span aria-hidden="true">›</span>
            <span id="detail-current" aria-current="page"></span>
        </nav>
        <h1 id="detail-title" class="catalog-title"></h1>
        <p id="detail-description" class="catalog-detail-description"></p>
        <div class="detail-install haluva-theme">
            <div class="haluva-select"><select class="haluva-control" id="detail-framework" aria-label="Framework instalasi"><option value="react">React / Next.js</option><option value="blade">Blade</option></select></div>
            <div class="detail-command"><span aria-hidden="true">$</span><code id="detail-install-command" tabindex="0" aria-label="Perintah instalasi"></code><button class="detail-icon-button" id="detail-install-copy" type="button" aria-label="Salin perintah instalasi" title="Salin perintah instalasi"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/></svg></button></div>
        </div>
        <div class="detail-toolbar">
            <div class="detail-tabs" role="tablist" aria-label="Contoh komponen">
                <button type="button" role="tab" id="detail-preview-tab" aria-controls="detail-preview" aria-selected="true"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2"/></svg>Preview</button>
                <button type="button" role="tab" id="detail-code-tab" aria-controls="detail-code" aria-selected="false" tabindex="-1"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></svg>Code</button>
            </div>
            <div class="detail-actions">
                <a class="detail-link" id="detail-demo" href="/semua-tiket" hidden>Buka demo Semua Tiket ↗</a>
                <button class="detail-icon-button" id="detail-reset" type="button" aria-label="Reset preview" title="Reset preview"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 1 2.6 6.4M3 12V5m0 7h7"/></svg></button>
                <button class="detail-copy-primary" id="detail-copy" type="button"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/></svg><span>Salin kode</span></button>
                <span class="sr-only" id="detail-copy-status" role="status"></span>
            </div>
        </div>
        <div role="tabpanel" id="detail-preview" aria-labelledby="detail-preview-tab" tabindex="0">
            <div class="detail-stage haluva-theme"><div class="sample"></div></div>
        </div>
        <div role="tabpanel" id="detail-code" aria-labelledby="detail-code-tab" tabindex="0" hidden>
            <div class="detail-code-frame">
                <div class="detail-code-header"><span><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6zm8 0v5h5M9 13h6m-6 4h6"/></svg><span id="detail-filename"></span></span><button id="detail-code-copy" type="button"><svg class="lucide-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/></svg><span>Salin</span></button></div>
                <pre class="detail-code" tabindex="0" aria-label="Contoh kode"><code id="detail-example"></code></pre>
            </div>
        </div>
        <section aria-labelledby="detail-when-title">
            <h2 class="catalog-section-title" id="detail-when-title">Kapan dipakai</h2>
            <ul id="detail-when"></ul>
        </section>
        <section aria-labelledby="detail-avoid-title">
            <h2 class="catalog-section-title" id="detail-avoid-title">Kapan tidak dipakai</h2>
            <p id="detail-avoid"></p>
        </section>
        <section aria-labelledby="detail-usage-title">
            <h2 class="catalog-section-title" id="detail-usage-title">Penggunaan</h2>
            <p id="detail-usage"></p>
            <p><a class="detail-link" id="detail-source">Lihat sumber di GitHub ↗</a></p>
        </section>
        <section aria-labelledby="detail-props-title">
            <h2 class="catalog-section-title" id="detail-props-title"></h2>
            <div class="detail-props-wrap">
                <table class="detail-props" aria-labelledby="detail-props-title">
                    <thead><tr><th scope="col">Nama</th><th scope="col">Deskripsi</th></tr></thead>
                    <tbody id="detail-props"></tbody>
                </table>
            </div>
        </section>
        <section aria-labelledby="detail-accessibility-title">
            <h2 class="catalog-section-title" id="detail-accessibility-title">Aksesibilitas</h2>
            <p id="detail-accessibility"></p>
        </section>`;

    const get = id => document.getElementById(id);
    const categoryLink = get('detail-category');
    categoryLink.textContent = categoryLabel;
    categoryLink.href = '/?kategori=' + encodeURIComponent(category);
    get('detail-current').textContent = name;
    get('detail-title').textContent = name;
    get('detail-description').textContent = description;
    document.title = name + ' · Haluvatech UI';
    if (affect) {
        get('detail-framework').closest('.haluva-select').hidden = true;
        for (const id of ['detail-avoid', 'detail-props', 'detail-accessibility']) get(id).closest('section').hidden = true;
    }
    get('detail-demo').hidden = componentSlug !== 'app-shell' && componentSlug !== 'data-grid';

    for (const text of when) {
        const li = document.createElement('li');
        li.textContent = text;
        get('detail-when').append(li);
    }
    get('detail-avoid').textContent = avoid;
    get('detail-usage').textContent = affect ? 'Contoh React 19 dan Next.js. Varian Clean dari Affect UI tersedia di bawah lisensi MIT.' : exportName ?
        'Pilih framework di perintah instalasi. Buka tab Code untuk contoh penggunaan yang sesuai. Panduan tiap framework ada di Dokumentasi.' :
        'Muat stylesheet paket, lalu terapkan kelas tema pada wadah aplikasi. Lihat contoh CSS di tab Code.';
    get('detail-source').href = 'https://github.com/haluvatech/design-system/blob/' + revision + '/' +
        (affect ? 'affect/source/' + affect.file : exportName ? (componentSlug === 'checkbox' ? 'react/checkbox.js' : 'react/index.js') : 'styles/tokens.css');
    get('detail-props-title').textContent = exportName ? 'Props' : 'Token';
    for (const prop of props) {
        const [label, help] = prop.split(' · ');
        const row = document.createElement('tr');
        const nameCell = document.createElement('th');
        const nameCode = document.createElement('code');
        const descriptionCell = document.createElement('td');
        nameCell.scope = 'row';
        nameCode.textContent = label;
        descriptionCell.textContent = help;
        nameCell.append(nameCode);
        row.append(nameCell, descriptionCell);
        get('detail-props').append(row);
    }
    get('detail-accessibility').textContent = accessibility;

    const sample = detail.querySelector('.detail-stage .sample');
    const examples = fieldExamples[componentSlug];
    if (shellVariant) sample.parentElement.dataset.workspacePreview = '';
    if (affect) sample.parentElement.dataset.affectPreview = '';
    const renderPreview = () => {
        clearDetailSelects?.();
        if (affect) {
            const frame = document.createElement('iframe');
            frame.className = 'affect-preview-frame';
            frame.title = 'Preview ' + name;
            frame.src = affectPreviewUrl(componentSlug);
            sample.replaceChildren(frame);
            return;
        }
        sample.innerHTML = shellVariant === 'wide' ? wideAppShellPreview() : shellVariant ? appShellPreview(shellVariant) : componentSlug === 'data-grid' && typeof window.dataGridPreview === 'function' ? window.dataGridPreview() : examples ? renderFieldExamples(examples, 'html') : preview;
        if (shellVariant) {
            clearWorkspacePreview?.();
            clearWorkspacePreview = bindAppShellPreview(sample);
        } else if (componentSlug === 'data-grid' && typeof window.bindDataGridPreview === 'function') {
            clearWorkspacePreview?.();
            clearWorkspacePreview = window.bindDataGridPreview(sample);
        }
        import('/select.js').then(({ initSelects, destroySelects }) => {
            if (!sample.isConnected) return;
            initSelects(detail);
            clearDetailSelects = () => destroySelects(detail);
        });
    };
    renderPreview();
    get('detail-reset').addEventListener('click', renderPreview);

    const framework = get('detail-framework');
    const example = get('detail-example');
    const command = get('detail-install-command');
    let source = '';
    function renderCode() {
        const blade = framework.value === 'blade';
        command.textContent = blade
            ? 'composer config repositories.haluvatech-design-system vcs git@github.com:haluvatech/design-system.git && composer require "haluvatech/design-system:dev-main#' + revision + '"'
            : 'npm install "git+ssh://git@github.com/haluvatech/design-system.git#' + revision + '"';
        if (affect) source = affect.source;
        else if (examples) {
            const components = new Set(examples.flat().map(field => fieldComponentNames[field.kind]));
            source = (blade ? (components.has('Select')
                ? "{{-- Muat select-auto.js sekali di layout setelah vendor:publish. --}}\n"
                : '') : "import { " + [...components].join(', ') + " } from '@haluvatech/design-system/react';\n\n")
                + renderFieldExamples(examples, blade ? 'blade' : 'react');
        } else source = !exportName ? reactExample : blade ? bladeExample :
            "import { " + exportName + " } from '@haluvatech/design-system/react';\n\n" + reactExample;
        get('detail-filename').textContent = componentSlug + (!exportName ? '.css' : blade ? '-example.blade.php' : '.example.tsx');
        renderDetailCode(example, source);
        get('detail-copy').lastElementChild.textContent = 'Salin kode';
        get('detail-code-copy').lastElementChild.textContent = 'Salin';
        get('detail-copy-status').textContent = '';
    }
    framework.addEventListener('change', renderCode);
    renderCode();

    const tabButtons = [get('detail-preview-tab'), get('detail-code-tab')];
    function selectTab(index, focus = false) {
        tabButtons.forEach((tab, i) => {
            tab.tabIndex = i === index ? 0 : -1;
            tab.setAttribute('aria-selected', String(i === index));
            get(tab.getAttribute('aria-controls')).hidden = i !== index;
        });
        get('detail-reset').hidden = index !== 0;
        if (focus) tabButtons[index].focus();
    }
    tabButtons.forEach((tab, i) => {
        tab.addEventListener('click', () => selectTab(i));
        tab.addEventListener('keydown', event => {
            const next = { ArrowLeft: 1-i, ArrowRight: 1-i, Home: 0, End: 1 }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            selectTab(next, true);
        });
    });
    async function copy(text, target, status) {
        try {
            await navigator.clipboard.writeText(text);
            get('detail-copy-status').textContent = status;
            return true;
        } catch {
            target();
            return false;
        }
    }
    function selectText(element) {
        const range = document.createRange();
        range.selectNodeContents(element);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        get('detail-copy-status').textContent = 'Teks dipilih. Gunakan perintah salin di browser.';
    }
    get('detail-install-copy').addEventListener('click', async () => {
        if(await copy(command.textContent, () => selectText(command), 'Perintah instalasi tersalin.')){
            get('detail-install-copy').title = 'Perintah tersalin';
            get('detail-install-copy').setAttribute('aria-label','Perintah instalasi tersalin');
        }
    });
    for(const id of ['detail-copy','detail-code-copy']){
        const button=get(id);
        button.addEventListener('click', async () => {
            if(await copy(source, () => {selectTab(1);selectText(example);}, 'Kode tersalin.'))
                button.lastElementChild.textContent = 'Disalin';
        });
    }
    detail.hidden = false;
}
