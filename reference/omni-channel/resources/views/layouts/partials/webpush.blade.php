{{--
    PWA: service worker + Web Push (notif walau browser ditutup).

    Dipindahkan dari render hook BODY_END QontakPanelProvider (#106) — logika
    JS-nya verbatim, hanya sumber $vapid/$csrf yang diambil langsung dari
    config()/csrf_token() karena partial ini disertakan langsung dari layout,
    bukan lewat render hook Filament.
--}}
<script>
(function () {
    var VAPID = @json(config('webpush.public_key'));
    var CSRF = @json(csrf_token());
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !VAPID) return;

    function urlB64ToUint8Array(s) {
        var pad = '='.repeat((4 - s.length % 4) % 4);
        var b64 = (s + pad).replace(/-/g, '+').replace(/_/g, '/');
        var raw = window.atob(b64), arr = new Uint8Array(raw.length);
        for (var i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
        return arr;
    }
    function sendSub(sub) {
        var d = sub.toJSON();
        fetch('/push/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': CSRF, 'Accept': 'application/json' },
            body: JSON.stringify({ endpoint: d.endpoint, keys: d.keys }),
        }).catch(function (e) { console.warn('push subscribe kirim gagal', e); });
    }
    function subscribe(reg) {
        reg.pushManager.getSubscription().then(function (sub) {
            if (sub) { sendSub(sub); return; }
            reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(VAPID) })
                .then(sendSub).catch(function (e) { console.warn('push subscribe gagal', e); });
        });
    }
    navigator.serviceWorker.register('/sw.js').then(function (reg) {
        function go() { subscribe(reg); }
        if (Notification.permission === 'granted') go();
        else if (Notification.permission === 'default') Notification.requestPermission().then(function (p) { if (p === 'granted') go(); });
    }).catch(function (e) { console.warn('SW register gagal', e); });
})();
</script>
