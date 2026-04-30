export const PING_MESSAGE = "tipsy-sync:ping";
export const HIGHLIGHT_MESSAGE = "tipsy-sync:highlight";

export type PingRequest = {
  type: typeof PING_MESSAGE;
};

export type HighlightRequest = {
  type: typeof HIGHLIGHT_MESSAGE;
  color?: string;
};

export type ExtensionRequest = PingRequest | HighlightRequest;

export type ExtensionResponse = {
  ok: boolean;
  source: "background" | "content";
  message: string;
};
