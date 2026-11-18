export const examples = {
  avatar: ['Avatar', 'Identitas anggota dengan inisial dan status.', '<Avatar name="Ayu Rahma" status="online" size={40} />'],
  badge: ['Badge', 'Label ringkas untuk status atau kategori.', '<Badge>Sedang ditinjau</Badge>'],
  breadcrumb: ['Breadcrumb', 'Jejak navigasi dari beranda hingga halaman aktif.', '<Breadcrumb items={[{ label: "Workspace", href: "#" }, { label: "Pengaturan", href: "#" }, { label: "Anggota" }]} />'],
  button: ['Button', 'Tombol untuk tindakan utama dan sekunder.', '<Button>Simpan perubahan</Button>'],
  card: ['Card', 'Wadah untuk konten yang saling berkaitan.', '<Card style={{ padding: 20 }}><strong>Ringkasan tim</strong><p>3 tiket baru menunggu.</p></Card>'],
  'change-summary': ['ChangeSummary', 'Ringkasan perubahan metrik antarperiode.', '<ChangeSummary title="Minggu ini" changes={[{ label: "Tiket selesai", change: "+12 tiket", tone: "good" }, { label: "Waktu respons", change: "4 menit", tone: "neutral" }]} />'],
  checkbox: ['Checkbox', 'Pilihan independen yang dapat dicentang.', '<Checkbox label="Notifikasi email" description="Saat ada balasan baru." defaultChecked />'],
  'code-block': ['CodeBlock', 'Cuplikan kode dengan penomoran dan salin.', '<CodeBlock filename="settings.json" language="json" code={JSON.stringify({ workspace: "haluvatech", notifications: true }, null, 2)} showLineNumbers />'],
  'color-picker': ['ColorPicker', 'Kontrol untuk memilih warna dari palet atau nilai hex.', '<ColorPicker label="Warna aksen" defaultValue="#b78b2e" />'],
  'comment-thread': ['CommentThread', 'Utas komentar dengan balasan dan detail.', '<CommentThread title="Diskusi tiket" currentUser={{ name: "Dina" }} messages={[{ id: "1", author: { name: "Ayu" }, createdAt: Date.now(), text: "Catatan pelanggan sudah diperbarui." }]} />'],
  'context-menu': ['ContextMenu', 'Menu yang dibuka dari item lewat klik kanan.', `<ContextMenu items={[
    { label: "Tandai sebagai favorit", onSelect: () => setStatus("Folder ditandai sebagai favorit.") },
    { label: "Arsipkan", onSelect: () => setStatus("Folder diarsipkan.") }
  ]}><Button variant="secondary" aria-describedby="context-menu-hint">Folder Operasional</Button></ContextMenu>`],
  'date-picker': ['DatePicker', 'Pemilih tanggal dengan kalender.', '<DatePicker label="Tanggal mulai" locale="id-ID" placeholder="Pilih tanggal" />'],
  'decision-inbox': ['DecisionInbox', 'Daftar keputusan yang menunggu tindakan pengguna.', '<DecisionInbox decisions={[{ id: "1", title: "Tinjau nama folder", detail: "Ubah nama folder tim menjadi Operasional.", primary: "Setujui", secondary: "Tolak" }]} />'],
  dialog: ['Dialog', 'Dialog untuk keputusan atau tugas yang memerlukan fokus.', '<Dialog title="Undang anggota" description="Tambahkan satu anggota ke workspace." trigger={<Button>Buka dialog</Button>}><TextField label="Email" type="email" placeholder="nama@contoh.test" /></Dialog>'],
  'dropdown-menu': ['DropdownMenu', 'Menu tindakan dari tombol pemicu.', `<DropdownMenu
    trigger={({ triggerProps }) => <Button variant="secondary" {...triggerProps}
      iconRight={<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>}
    >Tindakan</Button>}
    items={[
      { label: "Tandai untuk ditinjau", onSelect: () => setStatus("Item ditandai untuk ditinjau.") },
      { label: "Duplikat", onSelect: () => setStatus("Salinan item dibuat.") },
      { label: "Hapus", danger: true, onSelect: () => setStatus("Item contoh dihapus.") }
    ]}
  />`],
  'email-draft': ['EmailDraft', 'Draf email yang dapat ditinjau dan disunting.', '<EmailDraft />'],
  'empty-state': ['EmptyState', 'Pesan saat suatu area belum memiliki data.', '<EmptyState title="Belum ada tiket" text="Tiket baru akan muncul di sini." />'],
  'filter-menu': ['FilterMenu', 'Menu penyaring dengan beberapa kelompok opsi.', '<FilterMenu title="Filter tiket" groups={[{ id: "status", label: "Status", options: [{ id: "open", label: "Terbuka" }, { id: "done", label: "Selesai" }] }]} />'],
  'form-field': ['FormField', 'Label, petunjuk dan validasi di sekitar input.', '<FormField label="Nama workspace" hint="Nama ini ditampilkan ke anggota tim." required><TextField placeholder="Operasional" /></FormField>'],
  'hover-card': ['HoverCard', 'Pratinjau tambahan saat fokus atau hover.', '<HoverCard content={<><strong>Ayu Rahma</strong><p>Tim Operasional</p></>}><Button variant="secondary">Ayu Rahma</Button></HoverCard>'],
  'icon-button': ['IconButton', 'Tombol ikon dengan nama yang dapat dibaca screen reader.', '<IconButton label="Tambah" icon={<span aria-hidden="true">＋</span>} />'],
  kbd: ['Kbd', 'Penanda kombinasi tombol keyboard.', '<Kbd keys={["Ctrl", "K"]} />'],
  'message-actions': ['MessageActions', 'Tindakan seperti salin dan umpan balik pada pesan.', '<MessageActions text="Ringkasan harian sudah tersedia." versions={2} />'],
  'notification-stack': ['NotificationStack', 'Tumpukan notifikasi yang bisa ditutup satu per satu.', '<NotificationStack notices={[{ id: "1", title: "Tiket ditugaskan", text: "Tiket #HT-1042 masuk ke antreanmu." }, { id: "2", title: "Ringkasan siap", text: "Ringkasan harian tersedia." }]} />'],
  'number-input': ['NumberInput', 'Input angka dengan batas, langkah, dan satuan.', '<NumberInput label="Kapasitas tim" defaultValue={12} min={1} max={50} unit="anggota" />'],
  'otp-input': ['OtpInput', 'Isian kode yang dibagi menjadi beberapa digit.', '<OtpInput length={6} separator />'],
  pagination: ['Pagination', 'Navigasi antarhalaman untuk daftar panjang.', '<Pagination page={page} onPageChange={setPage} total={120} pageSize={20} />'],
  popover: ['Popover', 'Panel ringan yang menempel pada elemen pemicu.', '<Popover open={open} onClose={() => setOpen(false)} title="Pengaturan tampilan"><Checkbox label="Tampilkan status" defaultChecked /></Popover>'],
  'profile-menu': ['ProfileMenu', 'Ringkasan akun dan akses pengaturan profil.', `<div style={{ width: 260, maxWidth: "100%" }}>
    <ProfileMenu name="Ayu Rahma" email="ayu@contoh.test"
      items={[
        { id: "profile", label: "Pengaturan profil", icon: <SettingsIcon />, onSelect: () => setStatus("Pengaturan profil dipilih.") },
        { id: "language", label: "Bahasa", icon: <LanguageIcon />, onSelect: () => setStatus("Pengaturan bahasa dipilih.") },
        { id: "logout", label: "Keluar", icon: <LogoutIcon />, onSelect: () => setStatus("Aksi keluar dipilih.") }
      ]}
    />
  </div>`],
  'progress-tracker': ['ProgressTracker', 'Daftar langkah yang menampilkan progres penyelesaian.', '<ProgressTracker title="Siapkan workspace" steps={[{ id: "1", label: "Buat workspace", done: true }, { id: "2", label: "Undang anggota" }, { id: "3", label: "Hubungkan kanal" }]} />'],
  rating: ['Rating', 'Kontrol penilaian dengan variasi bintang.', '<Rating defaultValue={4} />'],
  'reaction-bar': ['ReactionBar', 'Baris reaksi dengan penghitung interaksi.', '<ReactionBar reactions={{ like: { count: 8 }, comment: { count: 3 } }} />'],
  resizable: ['ResizablePanelGroup', 'Panel berdampingan yang dapat diubah ukurannya.', `<div style={{ width: "100%" }}>
    <p style={{ margin: "0 0 12px", textAlign: "center", fontSize: 12 }}>Geser pemisah atau gunakan tombol panah.</p>
    <ResizablePanelGroup style={{ height: 210, border: "1px solid color-mix(in srgb, currentColor 18%, transparent)", borderRadius: 10 }}>
      <ResizablePanel defaultSize={35} minSize={22} style={{ padding: 16, background: "color-mix(in srgb, currentColor 5%, transparent)" }}>
        <strong>Workspace</strong>
        <ul style={{ listStyle: "none", padding: 0, lineHeight: 2 }}>
          <li>Ringkasan</li><li>Tiket</li><li>Anggota</li>
        </ul>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Ubah lebar panel navigasi" style={{ borderColor: "color-mix(in srgb, currentColor 34%, transparent)" }} />
      <ResizablePanel minSize={35} style={{ padding: 16 }}>
        <strong>Ringkasan tiket</strong>
        <p>3 tiket menunggu balasan.</p>
        <p style={{ borderTop: "1px solid color-mix(in srgb, currentColor 14%, transparent)", paddingTop: 10 }}>#HT-1042 · Penagihan</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>`],
  'scroll-area': ['ScrollArea', 'Area konten dengan scrollbar internal.', '<ScrollArea maxHeight={120} type="always" aria-label="Aktivitas">{Array.from({ length: 8 }, (_, i) => <p key={i}>Aktivitas #{i + 1}</p>)}</ScrollArea>'],
  'segmented-control': ['SegmentedControl', 'Pilihan tunggal yang ditata dalam beberapa segmen.', '<SegmentedControl aria-label="Tampilan tiket" options={[{ value: "all", label: "Semua" }, { value: "open", label: "Terbuka" }, { value: "done", label: "Selesai" }]} />'],
  select: ['Select', 'Pemilih satu opsi dari daftar.', '<Select label="Kanal" placeholder="Pilih kanal" options={[{ value: "wa", label: "WhatsApp" }, { value: "email", label: "Email" }]} />'],
  separator: ['Separator', 'Pemisah visual di antara bagian konten.', '<Separator label="atau" />'],
  skeleton: ['Skeleton', 'Placeholder visual selama konten dimuat.', '<div style={{ display: "grid", gap: 10 }}><Skeleton width={38} height={38} radius={19} /><Skeleton width="70%" /><Skeleton width="45%" /></div>'],
  'smart-recommendation': ['SmartRecommendation', 'Rekomendasi dengan alasan dan alternatif.', '<SmartRecommendation title="Pengaturan antrean" options={[{ id: "1", label: "Otomatis", reason: "Tiket dibagikan ke agen yang tersedia.", signal: 3 }, { id: "2", label: "Manual", reason: "Admin memilih agen.", signal: 1 }]} />'],
  spinner: ['Spinner', 'Indikator untuk proses yang sedang berjalan.', '<Spinner label="Memuat data" size={24} />'],
  switch: ['Switch', 'Pengaturan dengan dua keadaan yang eksplisit.', '<Switch label="Ringkasan mingguan" description="Kirim setiap Senin." defaultChecked />'],
  'tag-input': ['TagInput', 'Input yang mengubah entri menjadi tag.', '<TagInput label="Label tiket" defaultValue={["Penagihan", "Prioritas"]} placeholder="Tambah label…" />'],
  'text-area': ['TextArea', 'Input teks panjang dengan tinggi yang dapat menyesuaikan.', '<TextArea label="Catatan internal" placeholder="Tulis catatan…" />'],
  'text-field': ['TextField', 'Input teks satu baris dengan label dan petunjuk.', '<TextField label="Email" type="email" placeholder="nama@contoh.test" />'],
  'thinking-loader': ['ThinkingLoader', 'Indikator tahapan proses asisten.', '<ThinkingLoader phases={["Membaca tiket", "Menyiapkan ringkasan"]} loop />'],
  'time-picker': ['TimePicker', 'Pemilih waktu dengan interval yang dapat diatur.', '<TimePicker label="Jam kirim" hourCycle={24} step={15} />'],
  'tips-panel': ['TipsPanel', 'Panel untuk langkah penyiapan dan tips kontekstual.', '<TipsPanel title="Tips workspace" tips={[{ id: "1", title: "Hubungkan kanal", description: "Terima tiket dari email dan WhatsApp.", action: "Tandai selesai" }]} />'],
  'toggle-group': ['ToggleGroup', 'Sekumpulan tombol yang bisa dipilih satu atau lebih.', '<ToggleGroup aria-label="Format" items={[{ value: "bold", label: "Tebal" }, { value: "italic", label: "Miring" }]} defaultValue={["bold"]} />'],
  'tool-call-card': ['ToolCallCard', 'Detail eksekusi alat dengan input, hasil dan status.', '<ToolCallCard name="find_ticket" summary="Mencari tiket #HT-1042" status="success" args={{ ticket: "HT-1042" }} result={{ found: true }} />'],
  tooltip: ['Tooltip', 'Penjelasan singkat yang muncul saat hover atau fokus.', '<Tooltip content="Tambahkan anggota tim"><Button variant="secondary">Undang</Button></Tooltip>'],
  'tree-view': ['TreeView', 'Navigasi data hierarkis dengan cabang yang dapat dibuka.', '<TreeView aria-label="Folder tim" defaultExpanded={["ops"]} items={[{ id: "ops", label: "Operasional", children: [{ id: "tickets", label: "Tiket" }, { id: "reports", label: "Laporan" }] }]} />']
};
