/** Shared selector and tracker inputs for command coverage cases. */
import type { buildSuggestedAgentCommand } from "../../index.ts";

type AgentCommandOptions = Parameters<typeof buildSuggestedAgentCommand>[0];

/** Defaults of the context-pack refresh contract, with explicit field overrides for each case. */
export function packCommandOptions(selection: Partial<AgentCommandOptions["selection"]>, overrides: Partial<Omit<AgentCommandOptions, "selection">> = {}): AgentCommandOptions {
  return {
    commandName: "context-pack",
    selection: { ids: [], status: undefined, type: undefined, tag: undefined, inferredStatus: false, ...selection },
    limit: 25, defaultLimit: 25, recentLimit: 5, defaultRecentLimit: 5,
    includeClosed: false, neighborhood: true, neighborhoodDepth: 1, includeFormatFlag: true,
    ...overrides,
  };
}
