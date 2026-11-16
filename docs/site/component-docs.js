const formPreviewCards = {
  "input": "<div class=\"detail-form-card\">\n    <label class=\"haluva-field\">Nama workspace<input class=\"haluva-control\" value=\"Studio Nusantara\" maxlength=\"32\"></label>\n    <label class=\"haluva-field\">Slug workspace<input class=\"haluva-control\" value=\"studio-nusantara\" aria-describedby=\"input-slug-hint\"><span class=\"detail-field-note\" id=\"input-slug-hint\">Gunakan huruf kecil, angka, atau tanda hubung.</span></label>\n    <label class=\"haluva-field\">Email penagihan<input class=\"haluva-control\" type=\"email\" value=\"billing@studio\" aria-invalid=\"true\" aria-describedby=\"input-email-error\"><span class=\"detail-field-note detail-field-error\" id=\"input-email-error\">Masukkan alamat email lengkap.</span></label>\n    <label class=\"haluva-field\">ID workspace<input class=\"haluva-control\" value=\"ws_nusantara\" readonly></label>\n</div>",
  "select": "<div class=\"detail-form-card\">\n    <label class=\"haluva-field\">Peran<select class=\"haluva-control\"><option>Editor</option><option>Admin</option><option>Viewer</option></select></label>\n    <label class=\"haluva-field\">Bahasa<select class=\"haluva-control\" aria-describedby=\"select-language-hint\"><option>Indonesia</option><option>English</option></select><span class=\"detail-field-note\" id=\"select-language-hint\">Bahasa yang tampil di workspace.</span></label>\n    <label class=\"haluva-field\">Workspace<select class=\"haluva-control\" disabled><option>Studio Nusantara</option></select></label>\n</div>",
  "textarea": "<div class=\"detail-form-card\">\n    <label class=\"haluva-field\">Catatan<textarea class=\"haluva-control\" rows=\"3\" placeholder=\"Tambahkan catatan\"></textarea></label>\n    <label class=\"haluva-field\">Deskripsi workspace<textarea class=\"haluva-control\" rows=\"3\" aria-describedby=\"textarea-description-hint\">Ruang kerja tim operasional.</textarea><span class=\"detail-field-note\" id=\"textarea-description-hint\">Catatan ini dapat dilihat anggota workspace.</span></label>\n</div>"
};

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
      "Halaman workspace yang berbagi header dan navigasi.",
      "Halaman dengan panel konteks dan area konten yang bergulir."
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
    "<DataGrid label=\"Tiket\" footer={<span>1 tiket</span>}>\n  <thead><tr><th scope=\"col\">Kontak</th><th scope=\"col\">Status</th></tr></thead>\n  <tbody><tr><td>Ayu</td><td>Terbuka</td></tr></tbody>\n</DataGrid>",
    "<x-haluva::data-grid label=\"Tiket\">\n    <thead><tr><th scope=\"col\">Kontak</th><th scope=\"col\">Status</th></tr></thead>\n    <tbody><tr><td>Ayu</td><td>Terbuka</td></tr></tbody>\n    <x-slot:footer>1 tiket</x-slot:footer>\n</x-haluva::data-grid>",
    [
      "Daftar yang perlu dibandingkan lintas kolom.",
      "Tabel operasional dengan kontrol urut, filter, atau pagination."
    ],
    "Pilih daftar sederhana untuk konten yang hanya punya satu atau dua atribut.",
    "Gunakan header kolom native. Aplikasi menyediakan data dan mengelola sort, filter, seleksi, dan pagination.",
    [
      "label · Nama area tabel",
      "footer · Konten di luar area scroll horizontal",
      "children / slot · thead dan tbody native"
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
    "<Input name=\"workspace\" label=\"Nama workspace\" required />",
    "<x-haluva::input name=\"workspace\" label=\"Nama workspace\" required />",
    [
      "Mengisi nilai singkat seperti nama, email, atau nomor."
    ],
    "Gunakan Textarea jika jawabannya perlu beberapa baris.",
    "Sediakan label yang tetap terlihat ketika pengguna mulai mengetik.",
    [
      "label · Nama field",
      "hint, error · Panduan atau pesan validasi",
      "type, required · Atribut input native"
    ]
  ],
  "select": [
    "Select",
    "<Select name=\"role\" label=\"Peran\" defaultValue=\"editor\">\n  <option value=\"editor\">Editor</option>\n  <option value=\"admin\">Admin</option>\n</Select>",
    "<x-haluva::select name=\"role\" label=\"Peran\">\n    <option value=\"editor\" selected>Editor</option>\n    <option value=\"admin\">Admin</option>\n</x-haluva::select>",
    [
      "Memilih satu nilai dari daftar opsi tetap."
    ],
    "Untuk dua pilihan on/off yang segera berlaku, gunakan Switch.",
    "Gunakan label yang jelas dan biarkan kontrol native menangani keyboard.",
    [
      "label · Nama field",
      "hint, error · Panduan atau pesan validasi",
      "children / slot · Elemen option"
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
    "<Textarea name=\"note\" label=\"Catatan\" rows={4} />",
    "<x-haluva::textarea name=\"note\" label=\"Catatan\" rows=\"4\" />",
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

function renderComponentDetail(item, revision) {
    const [category, categoryLabel, name, description, preview] = item;
    const slug = name.toLowerCase().replaceAll(' ', '-');
    const [exportName, reactExample, bladeExample, when, avoid, accessibility, props] = componentDocumentation[slug];
    const detail = document.getElementById('component-detail');
    detail.innerHTML = `
        <nav class="detail-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Komponen</a><span aria-hidden="true">›</span>
            <a id="detail-category"></a><span aria-hidden="true">›</span>
            <span id="detail-current" aria-current="page"></span>
        </nav>
        <h1 id="detail-title" class="catalog-title"></h1>
        <p id="detail-description" class="catalog-detail-description"></p>
        <div class="detail-install">
            <select id="detail-framework" aria-label="Framework instalasi"><option value="react">React / Next.js</option><option value="blade">Blade</option></select>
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
    get('detail-demo').hidden = slug !== 'app-shell' && slug !== 'data-grid';

    for (const text of when) {
        const li = document.createElement('li');
        li.textContent = text;
        get('detail-when').append(li);
    }
    get('detail-avoid').textContent = avoid;
    get('detail-usage').textContent = exportName ?
        'Pilih framework di perintah instalasi. Buka tab Code untuk contoh penggunaan yang sesuai. Panduan tiap framework ada di Dokumentasi.' :
        'Muat stylesheet paket, lalu terapkan kelas tema pada wadah aplikasi. Lihat contoh CSS di tab Code.';
    get('detail-source').href = 'https://github.com/haluvatech/design-system/blob/' + revision + '/' +
        (exportName ? (slug === 'checkbox' ? 'react/checkbox.js' : 'react/index.js') : 'styles/tokens.css');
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
    const renderPreview = () => { sample.innerHTML = formPreviewCards[slug] ?? preview; };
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
        source = !exportName ? reactExample : blade ? bladeExample :
            "import { " + exportName + " } from '@haluvatech/design-system/react';\n\n" + reactExample;
        get('detail-filename').textContent = slug + (!exportName ? '.css' : blade ? '-example.blade.php' : '.example.tsx');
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
