(() => {
    const checkInterval = 30_000;
    const idleDelay = 20_000;
    const assets = [...new Set([
        new URL(location.pathname, location.origin).href,
        ...Array.from(document.querySelectorAll('link[rel="stylesheet"][href], script[src]'),
            asset => asset.href || asset.src).filter(url => new URL(url).origin === location.origin),
    ])];
    const versions = new Map();
    let lastActivity = performance.now();
    let lastCheck = -Infinity;
    let checking = false;
    let updatePending = false;
    let reloading = false;

    function markActivity() {
        lastActivity = performance.now();
    }

    function canReload() {
        return document.visibilityState === 'visible'
            && performance.now() - lastActivity >= idleDelay
            && !document.querySelector('dialog[open]')
            && !document.activeElement?.matches('input, select, textarea, [contenteditable="true"]')
            && !document.getSelection()?.toString()
            && !document.querySelector('.search')?.value;
    }

    async function checkForUpdate() {
        if (document.visibilityState !== 'visible' || checking || reloading) return;
        if (!updatePending && performance.now() - lastCheck >= checkInterval) {
            checking = true;
            lastCheck = performance.now();
            try {
                await Promise.all(assets.map(async url => {
                    try {
                        const response = await fetch(url, {
                            method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(8000),
                        });
                        if (!response.ok) return;
                        const version = response.headers.get('ETag');
                        if (!version) return;
                        if (versions.has(url) && versions.get(url) !== version) updatePending = true;
                        versions.set(url, version);
                    } catch {
                        // A network failure leaves the existing version in place.
                    }
                }));
            } finally {
                checking = false;
            }
        }

        if (updatePending && canReload()) {
            reloading = true;
            window.dispatchEvent(new Event('haluva:catalog-update'));
            location.reload();
        }
    }

    for (const event of ['pointerdown', 'keydown', 'input', 'scroll']) {
        window.addEventListener(event, markActivity, { capture: true, passive: true });
    }
    document.addEventListener('visibilitychange', checkForUpdate);
    setInterval(checkForUpdate, 5_000);
    checkForUpdate();
})();
