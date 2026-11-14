@props(['stage' => 0, 'standalone' => false])
                    <div class="tk-v2-connection-preview" data-story-visual="{{ $stage }}" @if ($stage > 0 && ! $standalone) hidden @endif>
                        <span class="tk-v2-public-tag">Ilustrasi konfigurasi · bukan koneksi aktif</span>
                        <div class="tk-v2-connection-preview__hub"><x-tk.icon :name="$stage === 0 ? 'link' : 'shield-check'" size="28" /></div>
                        <h4>{{ $stage === 0 ? 'Kanal organisasi, terhubung.' : 'Siap menerima pesan pertama.' }}</h4>
                        <p class="tk-v2-public-copy">{{ $stage === 0 ? 'Pilih kanal dan hubungkan akun bisnis yang akan dikelola bersama tim.' : 'Periksa persyaratan penyedia, lalu uji aliran pesan ke Inbox.' }}</p>
                        <ul class="tk-v2-connection-preview__channels">
                            @foreach (['whatsapp', 'instagram', 'messenger', 'telegram', 'email', 'chat'] as $channel)<li><x-tk.v2.channel-badge :channel="$channel" /></li>@endforeach
                        </ul>
                        @if ($stage === 1)<ul class="tk-v2-checklist"><li><x-tk.icon name="check" size="16" />Izin dan webhook sesuai kanal</li><li><x-tk.icon name="check" size="16" />Uji koneksi dan pesan percobaan</li><li><x-tk.icon name="check" size="16" />Pesan baru diterima di Inbox</li></ul>@endif
                    </div>
