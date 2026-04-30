import {
  HIGHLIGHT_MESSAGE,
  PING_MESSAGE,
  type ExtensionRequest,
  type ExtensionResponse
} from "./messages";

chrome.runtime.onInstalled.addListener(() => {
  console.info("Tipsy Sync extension installed.");
});

chrome.runtime.onMessage.addListener(
  (request: ExtensionRequest, _sender, sendResponse: (response: ExtensionResponse) => void) => {
    if (request.type === PING_MESSAGE) {
      sendResponse({
        ok: true,
        source: "background",
        message: "Background received ping."
      });
      return true;
    }

    if (request.type === HIGHLIGHT_MESSAGE) {
      sendResponse({
        ok: true,
        source: "background",
        message: "Background acknowledged highlight request."
      });
      return true;
    }

    sendResponse({
      ok: false,
      source: "background",
      message: "Unknown message type."
    });
    return true;
  }
);
