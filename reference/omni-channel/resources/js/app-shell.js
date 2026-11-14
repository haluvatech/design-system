// =============================================================================
// Bundel JS shell UI mandiri /app (#98).
// -----------------------------------------------------------------------------
// Livewire + Alpine diimpor dari bundel ESM vendor dan di-start manual —
// SATU instance Alpine untuk semuanya. Jangan menambahkan `import 'alpinejs'`
// terpisah: dua instance Alpine saling menimpa direktif dan merusak morphing
// Livewire. Layout memanggil @livewireStyles + @livewireScriptConfig, yang
// sekaligus mematikan injeksi aset otomatis Livewire di halaman /app.
// Panel /qontak tidak tersentuh: ia memakai bundel Filament sendiri.
// =============================================================================

import { Livewire, Alpine } from '../../vendor/livewire/livewire/dist/livewire.esm';

// axios (+ header X-Requested-With) dan Echo/Reverb. bootstrap.js sudah
// mengimpor echo.js, yang membawa guard kunci build: bila VITE_REVERB_APP_KEY
// tidak ada saat build (CI, mesin dev tanpa .env), tidak ada instance Echo
// yang dibuat alih-alih melempar error di level modul. Lihat catatan echo.js.
import './bootstrap';

// Grafik Chart.js dasbor (#100): registrasi komponen Alpine `tkChart`.
import './charts';

// Kanvas editor Bot: kartu respons yang bisa digeser + garis cabang.
import './bot-kanvas';

import { registerMobileNavigation } from './design-system/mobile-navigation';
import { registerRowActionMenu } from './design-system/row-action-menu';
import { registerNavigationRail } from './design-system/navigation-rail';
import { registerV2Button } from './design-system/button';
import { registerV2Otp } from './design-system/otp-input';
import { registerV2OtpBridge } from './design-system/otp-livewire';
import { registerV2IntegrationBeam } from './design-system/integration-beam';
import { registerV2EmailRecipient } from './design-system/email-recipient';
import { registerV2AuthCloud } from './design-system/auth-cloud';
import { registerV2LeadSourcing } from './design-system/lead-sourcing';
import { registerV2AuthShowcase } from './design-system/auth-showcase';
import { registerV2Turnstile } from './design-system/turnstile';

registerNavigationRail(Alpine);
registerMobileNavigation(Alpine);
registerRowActionMenu(Alpine);
registerV2Button(Alpine);
registerV2Otp(Alpine);
registerV2OtpBridge(Alpine, Livewire);
registerV2IntegrationBeam(Alpine);
registerV2EmailRecipient(Alpine);
registerV2AuthCloud(Alpine);
registerV2LeadSourcing(Alpine);
registerV2AuthShowcase(Alpine);
registerV2Turnstile(Alpine);

// Font Geist dimuat melalui entry CSS bersama fonts.css, juga pada halaman publik.

// ---------------------------------------------------------------------------
// Unggah tarik-dan-lepas (<x-tk.v2.file-drop>): berkas langsung diunggah ke
// penyimpanan sementara Livewire saat dipilih ($wire.upload + progres), jadi
// tombol kirim formulir hanya mengirim rujukan berkas sementara.
// ---------------------------------------------------------------------------
Alpine.data('tkFileDrop', ({ model, multiple, maxBytes, accept }) => ({
    over: false,
    berkas: [],
    cocok(file) {
        if (! accept) return true;
        const nama = file.name.toLowerCase();
        return accept.split(',').map(s => s.trim().toLowerCase()).some(a =>
            a.startsWith('.') ? nama.endsWith(a) : (a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a));
    },
    keterangan(b) {
        const ukuran = b.ukuran >= 1048576 ? (b.ukuran / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b.ukuran / 1024)) + ' KB';
        return { mengunggah: 'Mengunggah… ' + b.progres + '%', siap: 'Siap · ' + ukuran, gagal: b.galat || 'Gagal diunggah' }[b.status];
    },
    pilih(files) {
        let daftar = Array.from(files || []);
        if (! multiple) { daftar = daftar.slice(0, 1); this.kosongkan(); }
        daftar.forEach(file => this.unggah(file));
    },
    unggah(file) {
        const b = { kunci: Math.random().toString(36).slice(2), nama: file.name, ukuran: file.size, progres: 0, status: 'mengunggah', tmp: null, galat: null,
            pratinjau: file.type.startsWith('image/') ? URL.createObjectURL(file) : null };
        this.berkas.push(b);
        const item = this.berkas[this.berkas.length - 1];
        if (! this.cocok(file)) { item.status = 'gagal'; item.galat = 'Jenis berkas tidak didukung.'; return; }
        if (file.size > maxBytes) { item.status = 'gagal'; item.galat = 'Berkas terlalu besar.'; return; }
        const selesai = (nama) => { item.tmp = Array.isArray(nama) ? nama[0] : nama; item.status = 'siap'; item.progres = 100; };
        const gagal = () => { item.status = 'gagal'; item.galat = 'Gagal diunggah. Coba lagi.'; };
        const progres = (e) => { item.progres = e.detail.progress; };
        if (multiple) {
            this.$wire.uploadMultiple(model, [file], selesai, gagal, progres, gagal, true);
        } else {
            this.$wire.upload(model, file, selesai, gagal, progres, gagal);
        }
    },
    hapus(i) {
        const b = this.berkas[i];
        if (b.pratinjau) URL.revokeObjectURL(b.pratinjau);
        this.berkas.splice(i, 1);
        if (b.status !== 'siap' || ! b.tmp) return;
        if (multiple) { this.$wire.removeUpload(model, b.tmp); } else { this.$wire.set(model, null); }
    },
    kosongkan() {
        this.berkas.forEach(b => b.pratinjau && URL.revokeObjectURL(b.pratinjau));
        this.berkas = [];
    },
    init() {
        // Formulir berhasil dikirim → komponen mengosongkan properti; ikut kosongkan daftar.
        this.$wire.$watch(model, (nilai) => { if (nilai === null || (Array.isArray(nilai) && nilai.length === 0)) this.kosongkan(); });
    },
}));

// ---------------------------------------------------------------------------
// Toast global (dipakai <x-tk.toast /> di layout).
// Kirim dari Livewire:  $this->dispatch('tk-toast', pesan: '...', jenis: 'success');
// dari Blade/Alpine:    $dispatch('tk-toast', { pesan: '...', jenis: 'danger' });
// dari sesi (redirect): session()->flash('tk-toast', ['pesan' => '...', 'jenis' => 'success']);
// ---------------------------------------------------------------------------
Alpine.data('tkToast', (awal = null) => ({
    daftar: [],
    penghitung: 0,
    timers: new Map(),

    init() {
        if (awal && awal.pesan) {
            this.tambah(awal);
        }
    },

    tambah(detail) {
        const toast = {
            id: ++this.penghitung,
            pesan: detail?.pesan ?? '',
            jenis: detail?.jenis ?? 'info',
            description: detail?.description ?? '',
        };

        if (!toast.pesan) return;

        this.daftar.unshift(toast);
        if (this.daftar.length > 3) this.tutup(this.daftar[this.daftar.length - 1].id);
        this.resume(toast.id);
    },

    pause(id) { clearTimeout(this.timers.get(id)); this.timers.delete(id); },
    resume(id) { this.pause(id); this.timers.set(id, setTimeout(() => this.tutup(id), 6000)); },
    destroy() { this.timers.forEach(clearTimeout); this.timers.clear(); },
    tutup(id) {
        this.pause(id);
        this.daftar = this.daftar.filter((t) => t.id !== id);
    },
}));

// ---------------------------------------------------------------------------
// Enam kotak kode MFA (#129, dipakai <x-tk.mfa-code-boxes>).
// Auto-maju ke kotak berikutnya saat terisi, mundur saat backspace pada
// kotak kosong, paste kode penuh langsung mengisi semua kotak. Nilai
// gabungan disetel ke properti Livewire (nama di `properti`, bawaan `code`)
// lewat $wire.set — tidak memakai wire:model per kotak.
//
// Direset dari server dgn: $this->dispatch('mfa-code-invalid');
// ---------------------------------------------------------------------------
Alpine.data('mfaCodeBoxes', (properti = 'code', inputSelector = '.tk-v2-admin-mfa-boxes__input') => ({
    // Kotak dirender statis di Blade dan wadahnya wire:ignore — Alpine hanya
    // membaca/menulis nilai input langsung, tidak pernah me-render ulang node.
    // Itu syarat agar mengetik enam digit berturut-turut tidak kehilangan
    // fokus (bug: cursor balik-balik, harus klik manual tiap kotak).
    init() {
        // Listener dipasang manual: atribut x-on: pada anak TIDAK diproses
        // Alpine di dalam subtree wire:ignore (lihat catatan di komponen).
        this.boxes().forEach((box, i) => {
            box.addEventListener('input', (event) => this.onInput(i, event));
            box.addEventListener('keydown', (event) => this.onKeydown(i, event));
            box.addEventListener('paste', (event) => this.onPaste(event));
            box.addEventListener('focus', () => box.select());
            box.addEventListener('click', () => box.select());
        });

        this.$el.closest('form')?.addEventListener('submit', () => this.commit());

        this.focusBox(0);
    },

    boxes() {
        return [...this.$el.querySelectorAll(inputSelector)];
    },

    focusBox(i) {
        const box = this.boxes()[i];
        box?.focus();
        box?.select?.();
    },

    kode() {
        return this.boxes().map((b) => b.value.replace(/\D/g, '').slice(-1) || '').join('');
    },

    /**
     * Simpan ke properti Livewire TANPA permintaan jaringan (argumen ketiga
     * false). Versi lama memakai $wire.set biasa, jadi setiap digit memicu
     * round-trip + morph DOM yang melempar kursor pengguna.
     */
    commit() {
        this.$wire.set(properti, this.kode(), false);
    },

    /** Kirim formulir begitu enam digit lengkap — tanpa klik tombol. */
    submitBilaLengkap() {
        if (this.kode().length === 6) {
            this.commit();
            this.$el.closest('form')?.requestSubmit();
        }
    },

    onInput(i, event) {
        const bersih = event.target.value.replace(/\D/g, '');

        if (bersih.length > 2) {
            this.isiDari(i, bersih);

            return;
        }

        // Ambil digit terakhir bila ada 1-2 digit (mis. menimpa isi kotak lama)
        const digit = bersih.slice(-1);
        event.target.value = digit;
        this.commit();

        if (digit && i < 5) {
            this.focusBox(i + 1);
        }

        this.submitBilaLengkap();
    },

    onKeydown(i, event) {
        if (event.key === 'Backspace' && event.target.value === '' && i > 0) {
            event.preventDefault();
            const sebelum = this.boxes()[i - 1];
            if (sebelum) sebelum.value = '';
            this.focusBox(i - 1);
            this.commit();

            return;
        }

        if (event.key === 'ArrowLeft' && i > 0) {
            event.preventDefault();
            this.focusBox(i - 1);
        }

        if (event.key === 'ArrowRight' && i < 5) {
            event.preventDefault();
            this.focusBox(i + 1);
        }
    },

    onPaste(event) {
        event.preventDefault();
        const teks = (event.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);

        if (teks) this.isiDari(0, teks);
    },

    isiDari(mulai, teks) {
        const kotak = this.boxes();

        [...teks].forEach((d, n) => {
            const target = kotak[mulai + n];
            if (target) target.value = d;
        });

        this.commit();
        this.focusBox(Math.min(mulai + teks.length, 5));
        this.submitBilaLengkap();
    },

    reset() {
        this.boxes().forEach((b) => { b.value = ''; });
        this.commit();
        this.focusBox(0);
    },
}));

// ---------------------------------------------------------------------------
// Store status sidebar navigasi (minimize / expand).
// Disimpan di localStorage agar tetap diingat saat reload/navigasi.
// ---------------------------------------------------------------------------
Alpine.store('inboxDetail', { open: false, available: false, tab: 'detail' });

Alpine.store('nav', {
    minimized: (() => {
        try {
            return localStorage.getItem('tk_nav_minimized') === 'true';
        } catch {
            return false;
        }
    })(),
    toggle() {
        this.minimized = !this.minimized;
        try {
            localStorage.setItem('tk_nav_minimized', this.minimized ? 'true' : 'false');
            document.documentElement.classList.toggle('tk-v2-admin-nav-minimized-init', this.minimized);
        } catch {}
    },
});

// Browser history controls: use the Navigation API where available so disabled
// states follow native Back/Forward, including Livewire navigation.
Alpine.data('tkShellHistory', () => ({
    canBack: false,
    canForward: false,
    init() {
        this.sync = () => {
            this.canBack = window.navigation?.canGoBack ?? window.history.length > 1;
            // Older browsers cannot expose the forward stack; native forward()
            // safely does nothing when there is no next entry.
            this.canForward = window.navigation?.canGoForward ?? true;
        };
        this.sync();
        window.navigation?.addEventListener('currententrychange', this.sync);
        window.addEventListener('popstate', this.sync);
        document.addEventListener('livewire:navigated', this.sync);
    },
    destroy() {
        window.navigation?.removeEventListener('currententrychange', this.sync);
        window.removeEventListener('popstate', this.sync);
        document.removeEventListener('livewire:navigated', this.sync);
    },
    back() { window.history.back(); },
    forward() { window.history.forward(); },
}));

// ---------------------------------------------------------------------------
// Penanda aktif sidebar pasca-navigasi SPA.
//
// Navbar dipertahankan @persist antar wire:navigate (#151), jadi atribut
// aria-current hasil render server tidak pernah diperbarui — semua menu bisa
// diklik tapi pil aktifnya diam di item lama. Di sini penandanya dihitung
// ulang di klien setiap navigasi selesai: cocok persis, atau awalan rute
// anak (mis. /app/contacts/5 menyalakan item /app/contacts).
const refreshActiveNavItem = () => {
    const path = window.location.pathname;

    document.querySelectorAll('.tk-v2-admin-nav__item, [data-shell-nav]').forEach((item) => {
        let href;
        try {
            href = new URL(item.href, window.location.origin).pathname;
        } catch {
            return;
        }

        // #23 — item "Pengaturan" ikut menyala di seluruh halaman pengaturan
        // (path-nya dibawa server di data-nav-also).
        let also = [];
        try {
            also = JSON.parse(item.dataset.navAlso || '[]');
        } catch {}

        const active = [href, ...also].some((p) => path === p || path.startsWith(p + '/'));

        if (active) {
            item.setAttribute('aria-current', 'page');
        } else {
            item.removeAttribute('aria-current');
        }
    });
};

document.addEventListener('livewire:navigated', refreshActiveNavItem);

// #29 — rail paksa di area bersidebar sendiri (Pengaturan). <html> tidak ikut
// diganti wire:navigate, jadi kelasnya diselaraskan dengan .tk-v2-admin-app halaman baru.
document.addEventListener('livewire:navigated', () => {
    document.documentElement.classList.toggle('tk-v2-admin-mode-seksi', !!document.querySelector('.tk-v2-admin-app--seksi'));
});

// V2 selects remain native; controls own their accessible chevron.

Livewire.start();
