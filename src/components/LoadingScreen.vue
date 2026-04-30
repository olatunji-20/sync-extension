<script setup lang="ts">
const browserShortcuts = [
  { name: "Chrome", icon: "🟢" },
  { name: "Firefox", icon: "🟠" },
  { name: "Opera", icon: "🔴" },
  { name: "Arc", icon: "🟣" },
  { name: "Edge", icon: "🔵" }
];
</script>

<template>
  <div class="mx-auto flex h-[900px] w-full max-w-[300px] flex-col items-center px-4 py-10">
    <div class="mt-[245px] flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#f8c947] via-[#ef8ca6] to-[#7857ff]">
      <span class="text-sm text-white">✦</span>
    </div>

    <p class="mt-5 text-[13px] text-[#222642]">... all your bookmarks in one place</p>

    <div class="mt-auto mb-6 flex items-center gap-2 rounded-full bg-[#e6e6e8] px-2.5 py-2">
      <button
        v-for="browser in browserShortcuts"
        :key="browser.name"
        type="button"
        :aria-label="browser.name"
        class="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f1f3] text-[13px]"
      >
        {{ browser.icon }}
      </button>
    </div>
  </div>
</template>
