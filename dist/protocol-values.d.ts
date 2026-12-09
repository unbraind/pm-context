/** Shared value predicates for the package's structured context protocols. */
/** Accept objects other than null and arrays where a protocol allows non-plain records. */
export declare function objectRecord(value: unknown): value is Record<string, unknown>;
/** Require the ordinary record prototype where the protocol disallows exotic objects. */
export declare function plainRecord(value: unknown): value is Record<string, unknown>;
/** Require precisely the enumerable indexed keys retained by JSON arrays. */
export declare function denseJsonArray(value: unknown): value is unknown[];
/** Reject enumerable qualifiers that the protocol does not understand. */
export declare function knownKeys(value: Record<string, unknown>, allowed: readonly string[]): boolean;
/** Match a bounded portable protocol identifier. */
export declare function protocolIdentifier(value: unknown): value is string;
/** Preserve the host error's exact message, exit code and recovery metadata. */
export declare function protocolErrorArgs(code: string, remedy: string): [string, number, {
    code: string;
    nextSteps: string[];
}];
/** Sort protocol coordinates by code unit, independently of locale. */
export declare function compareCoordinates(a: string, b: string): number;
//# sourceMappingURL=protocol-values.d.ts.map