/** Shared value predicates for the package's structured context protocols. */
/** Accept objects other than null and arrays where a protocol allows non-plain records. */
export function objectRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}
/** Require the ordinary record prototype where the protocol disallows exotic objects. */
export function plainRecord(value) {
    return value !== null && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype;
}
/** Require precisely the enumerable indexed keys retained by JSON arrays. */
export function denseJsonArray(value) {
    return Array.isArray(value) && Object.keys(value).length === value.length && Object.keys(value).every((key, i) => key === String(i));
}
/** Reject enumerable qualifiers that the protocol does not understand. */
export function knownKeys(value, allowed) {
    return Object.keys(value).every((key) => allowed.includes(key));
}
/** Match a bounded portable protocol identifier. */
export function protocolIdentifier(value) {
    return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(value);
}
/** Preserve the host error's exact message, exit code and recovery metadata. */
export function protocolErrorArgs(code, remedy) {
    return [`${code}: ${remedy}`, 2, { code, nextSteps: [remedy] }];
}
/** Sort protocol coordinates by code unit, independently of locale. */
export function compareCoordinates(a, b) {
    return Number(a > b) - Number(a < b);
}
//# sourceMappingURL=protocol-values.js.map