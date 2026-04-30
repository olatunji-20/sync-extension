import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "Tipsy Sync",
  description: "Chrome extension starter built with Vue and Vite.",
  version: "0.0.1",
  permissions: ["storage", "activeTab", "scripting"],
  action: {
    default_title: "Tipsy Sync",
    default_popup: "index.html"
  },
  background: {
    service_worker: "src/background.ts",
    type: "module"
  },
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["src/content.ts"],
      run_at: "document_idle"
    }
  ]
});
