{{-- Mount once within the v2 boundary; reuses the existing headless toast controller. --}}
@props(['application' => false])
<div @class(['tk-v2-toasts', 'tk-v2-toasts--application' => $application]) x-data="tkToast(@js($application ? session('tk-toast') : null))" x-on:tk-toast.window="if (@js($application)) tambah($event.detail)" x-on:tk-v2-toast.window="tambah($event.detail)" role="status" aria-live="polite" aria-relevant="additions text">
    <template x-for="toast in daftar" :key="toast.id">
        <div class="tk-v2-toast" :data-tone="toast.jenis" @mouseenter="pause(toast.id)" @mouseleave="resume(toast.id)" @focusin="pause(toast.id)" @focusout="resume(toast.id)" :style="'--toast-index: ' + daftar.indexOf(toast)">
            <span x-show="toast.jenis !== 'danger' && toast.jenis !== 'warning'"><x-tk.icon name="check-circle" size="20" class="tk-v2-toast__icon" /></span>
            <span x-show="toast.jenis === 'danger' || toast.jenis === 'warning'"><x-tk.icon name="exclamation-circle" size="20" class="tk-v2-toast__icon" /></span>
            <div class="tk-v2-toast__message"><strong x-text="toast.pesan"></strong><p x-show="toast.description" x-text="toast.description"></p></div>
            <x-tk.v2.button variant="ghost" icon="x-mark" aria-label="Tutup pemberitahuan" x-on:click="tutup(toast.id)" />
        </div>
    </template>
</div>
