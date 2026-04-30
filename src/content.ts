import {
  HIGHLIGHT_MESSAGE,
  PING_MESSAGE,
  type ExtensionRequest,
  type ExtensionResponse
} from "./messages";

let activeOutlineColor = "";

function applyPageOutline(color: string): void {
  document.documentElement.style.outline = `3px solid ${color}`;
  document.documentElement.style.outlineOffset = "-3px";
  activeOutlineColor = color;
}

chrome.runtime.onMessage.addListener(
  (request: ExtensionRequest, _sender, sendResponse: (response: ExtensionResponse) => void) => {
    if (request.type === PING_MESSAGE) {
      sendResponse({
        ok: true,
        source: "content",
        message: "Content script is active on this page."
      });
      return true;
    }

    if (request.type === HIGHLIGHT_MESSAGE) {
      const nextColor = request.color ?? "#22c55e";
      applyPageOutline(nextColor);
      sendResponse({
        ok: true,
        source: "content",
        message: `Applied page highlight: ${nextColor}`
      });
      return true;
    }

    sendResponse({
      ok: false,
      source: "content",
      message: "Unsupported content message."
    });
    return true;
  }
);

console.info("Tipsy Sync content script loaded.", { activeOutlineColor });
