{{-- Daftar tiket supervisor (#103) — pemindahan TicketsTable (#32).
     wire:poll 15 detik = paritas ->poll('15s') tabel lama. --}}
<div class="tk-v2-admin-crud" wire:poll.15s>
    <x-tk.v2.data-grid label="Daftar tiket">
        <x-slot:search>
            <x-tk.v2.data-grid-search label="Cari daftar tiket" name="search" wire:model.live.debounce.400ms="search"
                placeholder="Nama kontak / akun…" />
        </x-slot:search>

        <x-slot:ordering>
            <x-tk.v2.data-grid-ordering :fields="['last_message_at' => 'Pesan terakhir']" current="last_message_at" :direction="$sortDirection" />
        </x-slot:ordering>

        <x-slot:filters>
            <div class="tk-v2-admin-crud__filter">
                <x-tk.v2.form-select label="Layanan" name="queue" wire:model.live="queue" placeholder="Semua"
                             :opsi="$queueOptions" />
            </div>
            <div class="tk-v2-admin-crud__filter">
                <x-tk.v2.form-select label="Status" name="status" wire:model.live="status" placeholder="Semua"
                             :opsi="\App\Livewire\App\Tickets\Index::STATUS" />
            </div>
            <div class="tk-v2-admin-crud__filter">
                {{-- Penyelia perlu menjawab "tiket mana yang hampir/telah melewati
                     tenggat?" tanpa menyisir seluruh daftar (#31). --}}
                <x-tk.v2.form-select label="SLA" name="sla" wire:model.live="sla" placeholder="Semua"
                             :opsi="\App\Livewire\App\Tickets\Index::SLA" />
            </div>
            <label class="tk-v2-admin-cek" style="padding-bottom: 6px">
                <input type="checkbox" wire:model.live="mine"> Tiket saya
            </label>
            <label class="tk-v2-admin-cek" style="padding-bottom: 6px">
                <input type="checkbox" wire:model.live="unassigned"> Belum ditugaskan
            </label>
        </x-slot:filters>

        <x-slot:actions>
            @if ($unreadCount > 0)
                <x-tk.v2.badge variant="count">{{ $unreadCount }} belum dibaca</x-tk.v2.badge>
            @endif

        </x-slot:actions>
        <x-slot:selection>
            @if ($this->canBulkAct() && $selected !== [])
                <div class="tk-v2-data-grid-selection__summary" role="status"><strong>{{ count($selected) }} tiket dipilih</strong><span class="tk-v2-data-grid-selection__scope"> · pilihan manual</span></div>
                <div class="tk-v2-data-grid-selection__actions"><x-tk.v2.data-grid-control label="Aksi massal" icon="bolt" :compact="false" variant="primary">
                    @foreach ($this->bulkActions() as $kunci => $definisi)
                        <button type="button" class="tk-v2-admin-dropdown__item" wire:click="openAction('{{ $kunci }}')">
                            {{ $definisi['label'] }}
                        </button>
                    @endforeach
                </x-tk.v2.data-grid-control>
                <x-tk.v2.action variant="ghost" wire:click="$set('selected', [])">Batal</x-tk.v2.action></div>
            @endif
        </x-slot:selection>


    <x-tk.v2.table :paginasi="$tickets">
        <x-slot:kepala>
            @if ($this->canBulkAct())
                <th style="width: 32px">
                    <input type="checkbox" aria-label="Pilih semua di halaman ini"
                           x-bind:checked="@js($tickets->isNotEmpty()) && @js($tickets->pluck('id')->map(fn ($id) => (string) $id)->all()).every(id => $wire.selected.map(String).includes(String(id)))"
                           x-on:change="$wire.set('selected', $event.target.checked ? @js($tickets->pluck('id')->map(fn ($id) => (string) $id)->all()) : [])">
                </th>
            @endif
            <th>Kontak</th>
            <th>Layanan</th>
            <th>Status</th>
            <th>SLA</th>
            <th>Agen</th>
            <th>Baru</th>
            <x-tk.v2.th-sort medan="last_message_at" :arah="$sortDirection">Pesan terakhir</x-tk.v2.th-sort>
        </x-slot:kepala>

        @forelse ($tickets as $room)
            {{-- Daftar ini hanya permukaan pemantauan; percakapannya dibuka
                 di Inbox lewat deep link ?open={id}. --}}
            {{-- Tautan identitas membuka Inbox lewat SPA dan dapat diakses keyboard. --}}
            <tr wire:key="ticket-{{ $room->id }}">
                @if ($this->canBulkAct())
                    <td>
                        <input type="checkbox" value="{{ $room->id }}" wire:model.live="selected"
                               aria-label="Pilih tiket {{ $room->name }}">
                    </td>
                @endif
                <td>
                    <x-tk.v2.data-grid-identity :primary="$room->name ?: '(tanpa nama)'" :subtitle="$room->account_uniq_id" :href="$this->urlInbox($room->id)" wire:navigate />
                </td>
                <td>
                    @if ($room->queue)
                        <x-tk.v2.badge variant="neutral">{{ $room->queue->name }}</x-tk.v2.badge>
                    @else
                        —
                    @endif
                </td>
                <td>
                    <x-tk.product.ticket-status :value="$room->ticket_status" />
                </td>
                <td>
                    @if ($room->sla_status)
                        <x-tk.product.ticket-status :value="$room->sla_status" kind="sla" />
                    @else
                        —
                    @endif
                </td>
                <td>{{ $room->assignedAgent?->name ?? 'Belum ditugaskan' }}</td>
                <td>
                    @if ($room->unread_agent > 0)
                        <x-tk.v2.badge variant="count">{{ $room->unread_agent }}</x-tk.v2.badge>
                    @endif
                </td>
                <td title="{{ $room->last_message_at?->timezone('Asia/Jakarta')?->format('d/m/Y H:i') }} WIB">
                    {{ $room->last_message_at?->diffForHumans() ?? '-' }}
                </td>
            </tr>
        @empty
            <tr><td colspan="{{ $this->canBulkAct() ? 8 : 7 }}">
                <div class="tk-v2-admin-empty"><p class="tk-v2-admin-empty__title">Tidak ada tiket yang cocok</p></div>
            </td></tr>
        @endforelse
    </x-tk.v2.table>
    </x-tk.v2.data-grid>

    {{-- Modal konfirmasi aksi massal: konfirmasi WAJIB menyebut jumlah tiket
         terdampak (#32) — supervisor harus tahu ia akan menyentuh 3 tiket
         atau 300 sebelum menekan tombol. --}}
    <x-tk.v2.modal name="aksi-massal" :judul="$this->bulkActions()[$action]['label'] ?? 'Aksi massal'" lebar="480px">
        <div class="tk-v2-admin-form">
            @if (($this->bulkActions()[$action]['needs_value'] ?? false))
                <x-tk.v2.form-select
                    :label="$this->bulkActions()[$action]['label']"
                    name="actionValue"
                    wire:model.live="actionValue"
                    placeholder="Pilih…"
                    :opsi="$this->actionOptions()"
                    required />

                @if ($action === 'terapkan_template')
                    {{-- Yang dikonfirmasi harus isi template sebenarnya,
                         bukan sekadar namanya. --}}
                    <p class="tk-v2-admin-form__petunjuk" style="margin: 0">{{ $this->templateDescription() }}</p>
                @endif
            @endif

            <div class="tk-v2-admin-notice tk-v2-admin-notice--muted">
                <span>
                    Aksi ini akan diterapkan pada <strong>{{ count($selected) }}</strong> tiket terpilih.
                    Tiket di luar wewenang Anda otomatis dilewati.
                    Maksimum {{ $actionLimit }} tiket per aksi.
                </span>
            </div>
        </div>

        <x-slot:kaki>
            <x-tk.v2.action variant="ghost" x-on:click="$dispatch('tk-modal-close', { name: 'aksi-massal' })">Batal</x-tk.v2.action>
            <x-tk.v2.action variant="primary" wire:click="runAction" wire:loading.attr="disabled" wire:target="runAction">
                <span wire:loading.remove wire:target="runAction">Jalankan</span>
                <span wire:loading wire:target="runAction">Memproses…</span>
            </x-tk.v2.action>
        </x-slot:kaki>
    </x-tk.v2.modal>
</div>
