export function createV2EmailRecipient(email, clipboard = globalThis.navigator?.clipboard) {
    return {
        copying: false,
        message: '',

        async copy() {
            if (this.copying) return;
            this.copying = true;
            this.message = '';

            try {
                if (typeof clipboard?.writeText !== 'function') throw new Error('Clipboard unavailable');
                await clipboard.writeText(email);
                this.$dispatch('tk-v2-toast', { pesan: 'Alamat email berhasil disalin.', jenis: 'success' });
            } catch {
                this.message = 'Tidak dapat menyalin otomatis. Pilih alamat email di atas lalu salin secara manual.';
            } finally {
                this.copying = false;
            }
        },
    };
}

export function registerV2EmailRecipient(Alpine) {
    Alpine.data('tkV2EmailRecipient', (email) => createV2EmailRecipient(email));
}
