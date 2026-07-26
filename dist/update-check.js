"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkForUpdate = checkForUpdate;
const REGISTRY_URL = 'https://registry.npmjs.org/auditbench-cli/latest';
const TIMEOUT_MS = 1500;
function isNewer(latest, current) {
    const a = latest.split('.').map(Number);
    const b = current.split('.').map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const x = a[i] ?? 0;
        const y = b[i] ?? 0;
        if (x > y)
            return true;
        if (x < y)
            return false;
    }
    return false;
}
/**
 * Best-effort update notice — never throws, never blocks the command it's
 * called from. Registry unreachable, offline, or this package not published
 * yet all just mean no notice, not an error.
 */
async function checkForUpdate(currentVersion) {
    try {
        const res = await fetch(REGISTRY_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!res.ok)
            return;
        const data = (await res.json());
        if (data.version && isNewer(data.version, currentVersion)) {
            console.error(`\nA new version of auditbench is available: ${currentVersion} → ${data.version}\n` +
                'Run `npm install -g auditbench-cli` to update.\n');
        }
    }
    catch {
        // Offline, timed out, or registry unreachable — silent, never blocks the command.
    }
}
