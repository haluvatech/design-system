{{--
    Tumpukan toast global (#98) — dipasang SEKALI oleh layout, jangan di
    halaman. Logika Alpine `tkToast` didaftarkan app-shell.js.

    Kirim dari Livewire : $this->dispatch('tk-toast', pesan: '...', jenis: 'success');
    dari Blade/Alpine   : $dispatch('tk-toast', { pesan: '...', jenis: 'danger' })
    lintas redirect     : session()->flash('tk-toast', ['pesan' => '...', 'jenis' => 'success']);
    jenis: success|warning|danger|info
--}}
<div class="tk-toasts"
     x-data="tkToast(@js(session('tk-toast')))"
     x-on:tk-toast.window="tambah($event.detail)"
     aria-live="polite">
    <template x-for="toast in daftar" :key="toast.id">
        <div class="tk-toast" :class="'tk-toast--' + toast.jenis">
            <span x-text="toast.pesan"></span>
            <button type="button" class="tk-toast__tutup" aria-label="Tutup pemberitahuan" x-on:click="tutup(toast.id)">✕</button>
        </div>
    </template>
</div>
