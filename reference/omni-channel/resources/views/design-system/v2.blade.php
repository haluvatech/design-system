{{-- Explicit v2 boundary inside the legacy catalog. Every new class is shown here. --}}
<div data-workspace-brand="{{ \App\Support\WorkspaceTheme::color('brand') ? 'custom' : 'default' }}" class="tk-v2 tk-v2-page tk-v2-catalog" id="v2-components">
    <x-tk.v2.toast />
    <section class="tk-v2-specimen" aria-labelledby="v2-brand-palette-title">
        <h2 class="tk-v2-specimen__title" id="v2-brand-palette-title">Palet Haluva · charcoal, gold, cream</h2>
        <p class="tk-v2-field__hint">Aksi utama memakai charcoal; secondary memakai outline netral dengan latar transparan dan hover cream. Gold tetap menjadi aksen khas. Warna status dan identitas kanal tetap memiliki perannya sendiri.</p>
        <div class="tk-v2-brand-palette">
            @foreach (['primary' => ['Charcoal', '--tk-v2-primary'], 'secondary' => ['Outline', '--tk-v2-secondary'], 'paper' => ['Cream', '--tk-palette-paper'], 'surface' => ['Putih', '--tk-v2-surface']] as $tone => [$name, $token])
                <div><span class="tk-v2-brand-palette__swatch" data-tone="{{ $tone }}">{{ $name }}</span><code>{{ $token }}</code></div>
            @endforeach
        </div>
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-cloud-title" data-auth-cloud-scope>
        <h2 class="tk-v2-specimen__title" id="v2-cloud-title">Ilustrasi autentikasi · Frost Cloud</h2>
        <p class="tk-v2-field__hint">Mata mengikuti kursor dan menutup saat kolom kata sandi atau tombol tampil/sembunyikan aktif. Isi kata sandi tidak dibaca. Animasi dapat dijeda dan mengikuti pengaturan pengurangan gerak.</p>
        <div class="tk-v2-grid">
            @foreach (['recovery', 'password', 'mail', 'success', 'otp'] as $cloudMode)
                <x-tk.v2.auth-cover :id="'v2-cloud-'.$cloudMode" title="Akses Anda, tetap terjaga." description="Contoh ilustrasi autentikasi." class="tk-v2-auth__cover--cloud">
                    <x-tk.v2.auth-cloud :mode="$cloudMode" />
                </x-tk.v2.auth-cover>
            @endforeach
        </div>
        <x-tk.v2.input label="Coba fokus kata sandi" name="catalogCloudPassword" type="password" autocomplete="off" />
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-lead-sourcing-title">
        <h2 class="tk-v2-specimen__title" id="v2-lead-sourcing-title">Ilustrasi pendaftaran · Lead Sourcing</h2>
        <p class="tk-v2-field__hint">Kanal email dan WhatsApp terhubung melalui pusat layanan. Susunan kartu mengikuti Affect UI Clean, dengan cahaya melintas yang dapat dijeda. Ilustrasi contoh, bukan status koneksi akun.</p>
        <x-tk.v2.lead-sourcing />
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-onboarding-title">
        <h2 class="tk-v2-specimen__title" id="v2-onboarding-title">Onboarding · tahapan dan data organisasi</h2>
        <x-tk.v2.step-progress :steps="['Akun', 'Verifikasi email', 'Organisasi']" :current="2" />
        <x-tk.v2.email-recipient email="sari@organisasi.id" />
        <p class="tk-v2-field__hint">Klik Salin untuk mencoba toast konfirmasi. Toast dapat ditutup dan hilang otomatis setelah 6 detik.</p>
        <x-tk.v2.email-recipient email="administrasi.dan.pelayanan.pelanggan@organisasi-dengan-nama-panjang.example.id" />
        <x-tk.v2.email-recipient email="kontak@organisasi.id" label="Email organisasi" :copyable="false" />
        <x-tk.v2.textarea label="Alamat lengkap organisasi" name="catalogOrganizationAddress" required hint="Nama jalan/gedung, kota/kabupaten, provinsi, dan kode pos." />
        <x-tk.v2.textarea label="Catatan" name="catalogOptionalNotes" disabled>Contoh nonaktif.</x-tk.v2.textarea>
        <x-tk.v2.textarea label="Alamat tidak lengkap" name="catalogInvalidAddress" error="Lengkapi alamat organisasi." />
        <label class="tk-v2-check tk-v2-check--multiline">
            <input type="checkbox"><span>Saya menyetujui <a class="tk-v2-inline-link" href="{{ route('legal.terms') }}">Syarat Layanan</a> dan memahami <a class="tk-v2-inline-link" href="{{ route('legal.privacy') }}">Kebijakan Privasi</a>.</span>
        </label>
        <p class="tk-v2-field__hint">Adapter email-code menghubungkan OTP generik ke verifikasi email server dan kirim ulang; contoh OTP generik di bawah tidak mengirim email. Widget turnstile mengikuti konfigurasi lingkungan.</p>
        <x-tk.v2.turnstile preview />
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-button-title">
        <h2 class="tk-v2-specimen__title" id="v2-button-title">Button · Affect UI Clean</h2>
        <p class="tk-v2-field__hint">Komponen x-tk.v2.button. Default md (28 px); login memakai lg (32 px). Tombol untuk aksi; navigasi memakai tautan, pergantian tampilan memakai tab.</p>
        <div class="tk-v2-stack">
            @foreach (['sm' => '24 px', 'md' => '28 px', 'lg' => '32 px'] as $size => $height)
                <div class="tk-v2-row" aria-label="Button {{ $height }}">
                    <x-tk.v2.button :size="$size">Simpan {{ $height }}</x-tk.v2.button>
                    <x-tk.v2.button :size="$size" variant="secondary">Sekunder</x-tk.v2.button>
                    <x-tk.v2.button :size="$size" variant="ghost">Batal</x-tk.v2.button>
                    <x-tk.v2.button :size="$size" variant="destructive" icon="trash">Hapus</x-tk.v2.button>
                </div>
            @endforeach
            <div class="tk-v2-row" aria-label="Button dengan ikon">
                <x-tk.v2.button icon="plus">Tambah item</x-tk.v2.button>
                <x-tk.v2.button icon-right="chevron-right" variant="secondary">Lanjutkan</x-tk.v2.button>
                <x-tk.v2.button icon="plus" size="sm" aria-label="Tambah item kecil" />
                <x-tk.v2.button icon="document-duplicate" variant="secondary" aria-label="Salin item" />
                <x-tk.v2.button icon-right="chevron-down" size="lg" variant="ghost" aria-label="Opsi lainnya" />
            </div>
            <div class="tk-v2-row" aria-label="Button loading dan disabled">
                @foreach (['primary', 'secondary', 'ghost', 'destructive'] as $variant)
                    <x-tk.v2.button :variant="$variant" loading icon="arrow-up-tray">Menyimpan</x-tk.v2.button>
                    <x-tk.v2.button :variant="$variant" disabled>Nonaktif</x-tk.v2.button>
                @endforeach
                <x-tk.v2.button loading icon="document-duplicate" aria-label="Menyalin item" />
            </div>
            <div class="tk-v2-stack" x-data="{ demoBusy: false, demoCount: 0 }">
                <div class="tk-v2-row">
                    <x-tk.v2.button id="v2-loading-demo" icon="arrow-up-tray"
                                    x-bind:data-loading="demoBusy ? '' : null"
                                    x-on:click="demoBusy = true; demoCount++; setTimeout(() => demoBusy = false, 1800)">
                        Coba loading
                    </x-tk.v2.button>
                    <p class="tk-v2-field__hint" role="status">Aksi diterima: <span x-text="demoCount">0</span></p>
                </div>
                <p class="tk-v2-field__hint">Klik, Enter, atau Space. Selama loading, fokus tetap pada tombol dan klik berulang diabaikan. Contoh ini tidak mengirim data.</p>
            </div>
            <x-tk.v2.button variant="secondary" size="lg" block>Contoh lebar penuh</x-tk.v2.button>
        </div>
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-input-title">
        <h2 class="tk-v2-specimen__title" id="v2-input-title">Input · pola shadcn, visual Clean 32 px</h2>
        <p class="tk-v2-field__hint">Komponen x-tk.v2.input menyatukan label, penanda (wajib)/(opsional), hint, error, atribut native, dan ikon tanpa mengganti validasi backend.</p>
        <div class="tk-v2-grid">
            <x-tk.v2.input label="Nama lengkap" name="catalogName" placeholder="Masukkan nama" hint="Contoh dasar dengan deskripsi." />
            <x-tk.v2.input label="Email" name="catalogRequired" type="email" required placeholder="nama@instansi.go.id" />
            <x-tk.v2.input label="Hanya baca" name="catalogHanya baca" readonly value="Ruang kerja lokal" hint="Nilainya dapat dipilih dan disalin." />
            <x-tk.v2.input label="Nonaktif" name="catalogInactive" disabled value="Tidak tersedia" />
            <x-tk.v2.input label="Email tidak valid" name="catalogInvalid" type="email" value="nama@" error="Masukkan alamat email yang lengkap." hint="Hint dan error terhubung melalui aria-describedby." />
            <x-tk.v2.input label="Kata sandi" name="catalogSecret" type="password" autocomplete="new-password" />
            <x-tk.v2.input label="Kata sandi nonaktif" name="catalogSecretDisabled" type="password" disabled value="contoh-saja" />
            <x-tk.v2.input label="Cari percakapan" name="catalogSearchIcon" type="search" icon="magnifying-glass" placeholder="Cari nama atau nomor tiket" />
            <x-tk.v2.input label="Nomor telepon" name="catalogPhone" type="tel" autocomplete="tel" placeholder="+62" />
            <x-tk.v2.input label="Jumlah anggota" name="catalogNumber" type="number" min="1" max="100" value="5" />
            <x-tk.v2.input label="Tanggal mulai" name="catalogDate" type="date" />
            <x-tk.v2.input label="Lampiran" name="catalogFile" type="file" accept=".png,.jpg,.pdf" hint="Pemilih file native; contoh ini tidak mengunggah berkas." />
        </div>
        <div class="tk-v2-grid" aria-label="Contoh field group">
            <x-tk.v2.input label="Nama depan" name="catalogFirstName" autocomplete="given-name" />
            <x-tk.v2.input label="Nama belakang" name="catalogLastName" autocomplete="family-name" />
        </div>
        <form class="tk-v2-row" x-data="{ searchCount: 0 }" x-on:submit.prevent="searchCount++">
            <x-tk.v2.input label="Pencarian inline" name="catalogInline" type="search" placeholder="Ketik kata kunci" required />
            <x-tk.v2.button type="submit" size="lg" icon="magnifying-glass">Cari</x-tk.v2.button>
            <p class="tk-v2-field__hint" role="status">Pencarian contoh: <span x-text="searchCount">0</span></p>
        </form>
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-otp-title">
        <h2 class="tk-v2-specimen__title" id="v2-otp-title">Kode verifikasi · Affect UI Clean</h2>
        <p class="tk-v2-field__hint">Satu input asli, ring fokus bergerak, tempel kode, autofill, animasi error, dan status terverifikasi. Kotak mengikuti ukuran asli 40 × 44 px dan mengecil sesuai wadah.</p>
        <div class="tk-v2-stack" x-data>
            <x-tk.v2.otp-input id="catalog-otp-interactive" name="catalogOtpInteractive" label="Kode percobaan" separator
                x-on:otp-complete="const field = $el; const value = $event.detail.value; field.dispatchEvent(new CustomEvent('otp-status', { detail: { status: 'verifying' } })); setTimeout(() => { if (field.isConnected) field.dispatchEvent(new CustomEvent('otp-status', { detail: { status: value === '482913' ? 'success' : 'error', message: 'Kode tidak cocok. Coba 482913.' } })); }, 900)" />
            <div class="tk-v2-row">
                <x-tk.v2.button variant="secondary" x-on:click="document.getElementById('catalog-otp-interactive').dispatchEvent(new CustomEvent('otp-reset'))">Ulangi contoh</x-tk.v2.button>
                <p class="tk-v2-field__hint">Kode contoh: 482 913. Simulasi ini tidak mengirim data.</p>
            </div>
        </div>
        <div class="tk-v2-grid">
            <div class="tk-v2-stack">
                <span class="tk-v2-field__label">Sedang diperiksa</span>
                <x-tk.v2.otp-input id="catalog-otp-verifying" name="catalogOtpVerifying" value="482913" status="verifying" separator />
            </div>
            <div class="tk-v2-stack">
                <span class="tk-v2-field__label">Terverifikasi</span>
                <x-tk.v2.otp-input id="catalog-otp-success" name="catalogOtpSuccess" value="482913" status="success" separator />
            </div>
            <div class="tk-v2-stack">
                <span class="tk-v2-field__label">Galat tanpa mengosongkan kode</span>
                <x-tk.v2.otp-input id="catalog-otp-error" name="catalogOtpError" value="111111" status="error" :clear-on-error="false" error-message="Kode tidak cocok. Silakan coba lagi." />
            </div>
            <div class="tk-v2-stack">
                <span class="tk-v2-field__label">Nonaktif · 4 digit</span>
                <x-tk.v2.otp-input id="catalog-otp-disabled" name="catalogOtpDisabled" :length="4" value="1234" disabled />
            </div>
            <div class="tk-v2-stack">
                <span class="tk-v2-field__label">Alfanumerik · 8 karakter</span>
                <x-tk.v2.otp-input id="catalog-otp-alpha" name="catalogOtpAlpha" label="Kode alfanumerik" :length="8" :numeric="false" :separator="4" value="AB12" />
            </div>
            <div class="tk-v2-stack tk-v2-otp-preview--dark" data-theme="dark">
                <span class="tk-v2-field__label">Tema gelap · posisi tengah</span>
                <x-tk.v2.otp-input id="catalog-otp-dark" name="catalogOtpDark" value="482" separator align="center" />
            </div>
        </div>
        <div class="tk-v2-stack" x-data="{ resendCount: 0 }" x-on:otp-resend="resendCount++">
            <x-tk.v2.otp-input id="catalog-otp-resend" name="catalogOtpResend" label="Kode dengan opsi kirim ulang" resend :resend-in="3" />
            <p class="tk-v2-field__hint">Simulasi kirim ulang: <span x-text="resendCount">0</span>. Bukan layanan SMS/email; opsi ini tidak ditampilkan pada MFA autentikator.</p>
        </div>
    </section>
    <section class="tk-v2-specimen" aria-labelledby="v2-beam-title">
        <h2 class="tk-v2-specimen__title" id="v2-beam-title">Integration beam · ilustrasi kanal</h2>
        <p class="tk-v2-field__hint">Logo kanal menuju satu pusat layanan. Mendukung jeda, reduced motion, dan berhenti saat tidak terlihat. Ilustrasi ini bukan status koneksi akun.</p>
        <x-tk.v2.integration-beam />
    </section>
    <x-tk.v2.auth-shell preview>
        <x-tk.v2.auth-intro level="h2" id="v2-preview-title" title="Selamat datang kembali">
            Geist Variable · form putih tanpa card dengan cover slider showcase di kanan, lebar isi form 384 px. Input dan tombol login tetap 32 px.
        </x-tk.v2.auth-intro>
        <div class="tk-v2-form tk-v2-form--relaxed">
            <x-tk.v2.input id="catalog-v2-email" label="Email" name="catalogEmail" type="email" placeholder="nama@instansi.go.id" />
            <div class="tk-v2-form">
                <x-tk.v2.input id="catalog-v2-password" label="Kata sandi" name="catalogPassword" type="password" hint="Mendukung pengelola kata sandi dan tempel kata sandi.">
                    <x-slot:labelAction>
                        <x-tk.v2.help-disclosure label="Lupa kata sandi?">
                            <p>Pemulihan kata sandi mandiri belum tersedia. Hubungi administrator ruang kerja.</p>
                            <a class="tk-v2-inline-link" href="{{ route('help.index') }}">Buka pusat bantuan</a>
                        </x-tk.v2.help-disclosure>
                    </x-slot:labelAction>
                </x-tk.v2.input>
                <label class="tk-v2-check"><input type="checkbox"> Ingat saya di perangkat ini</label>
            </div>
            <div class="tk-v2-form">
                <x-tk.v2.button size="lg" block>Masuk</x-tk.v2.button>
                <x-tk.v2.auth-account-prompt />
            </div>
            <x-tk.v2.button size="lg" block loading>Masuk</x-tk.v2.button>
            <x-tk.v2.button variant="secondary" size="lg" block>Pakai kode pemulihan</x-tk.v2.button>
            <x-tk.v2.input id="catalog-v2-disabled" label="Input nonaktif" name="catalogDisabled" disabled value="Sedang diproses" />
            <x-tk.v2.input id="catalog-v2-error" label="Contoh galat" name="catalogError" type="email" value="nama@instansi.go.id"
                           error="Email atau kata sandi salah. Periksa kembali data Anda." />
            <x-tk.v2.notice>Contoh pemberitahuan status sesi.</x-tk.v2.notice>
            <x-tk.v2.notice danger>Contoh galat kode verifikasi. Silakan coba lagi.</x-tk.v2.notice>
            <div class="tk-v2-field tk-v2-field--center">
                <x-tk.v2.otp-input id="catalog-otp-auth" name="catalogOtpAuth" label="Contoh kode autentikator" separator align="center" />
                <p class="tk-v2-field__hint">Kode dan petunjuk autentikator terpusat dalam lebar form.</p>
            </div>
        </div>
        <div class="tk-v2-field">
            <span class="tk-v2-field__label">Contoh logo gambar (aset produk)</span>
            <div class="tk-v2-brand"><img class="tk-v2-brand__logo" src="{{ asset('icons/icon-192.png') }}" alt="Lambang Haluva Omnichannel"></div>
        </div>
        <x-tk.v2.auth-legal />
    </x-tk.v2.auth-shell>
</div>
