<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (event: "open-folders"): void;
}>();

const showBrowserMenu = ref(true);

const syncBrowsers = [
  { name: "Firefox", icon: "🟠" },
  { name: "Edge", icon: "🔵" },
  { name: "Safari", icon: "🔹" },
  { name: "Arc", icon: "🟣" }
];
</script>

<template>
  <div class="relative mx-auto flex h-[900px] w-full max-w-[300px] flex-col px-4 py-3">
    <header class="mb-6 flex items-center justify-between text-[#2b2f47]">
      <div class="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#f8c947] via-[#ef8ca6] to-[#7857ff] text-[10px] text-white">✦</div>
      <p class="text-[12px]">auto-sync is on 🪐</p>
      <div class="flex h-8 w-8 items-center justify-center rounded-full bg-[#4f67c7] text-[14px] text-white">A</div>
    </header>

    <div class="relative mb-6 rounded-full bg-[#e5e5e8] p-1.5">
      <div class="flex items-center gap-2">
        <button class="rounded-full bg-[#232742] px-4 py-2 text-[12px] text-white">All</button>
        <button class="flex items-center gap-2 rounded-full bg-[#f1f1f3] px-4 py-2 text-[12px] text-[#2f344f]">
          <span class="text-[12px]">🟢</span>
          Chrome
        </button>
        <button class="ml-auto h-9 w-9 rounded-full bg-[#f1f1f3] text-[22px] leading-none text-[#2f344f]">+</button>
      </div>

      <div
        v-if="showBrowserMenu"
        class="absolute left-[70px] top-[42px] z-10 w-[198px] rounded-xl bg-[#f4f4f5] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.14)]"
      >
        <div
          v-for="browser in syncBrowsers"
          :key="browser.name"
          class="mb-3 flex items-center justify-between last:mb-0"
        >
          <div class="flex items-center gap-2 text-[13px] text-[#2f344f]">
            <span>{{ browser.icon }}</span>
            {{ browser.name }}
          </div>
          <button class="rounded-full bg-[#232742] px-3 py-1 text-[12px] text-white">Open</button>
        </div>
      </div>
    </div>

    <div class="mb-6 flex h-9 items-center rounded-full bg-[#e7e7ea] px-4 text-[12px] text-[#9ba0ae]">
      <span class="mr-2 text-[14px] text-[#59607a]">🔍</span>
      Search all bookmarks
    </div>

    <div class="mb-12 flex items-center justify-between">
      <h2 class="text-[17px] font-medium text-[#232742]">All bookmarks</h2>
      <div class="flex items-center gap-3 text-[#59607a]">
        <button class="text-[14px]">☰</button>
        <button class="text-[14px]">✎</button>
      </div>
    </div>

    <div class="mt-14 flex flex-1 flex-col items-center px-4 text-center">
      <div class="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f8c947] via-[#ef8ca6] to-[#7857ff] text-sm text-white">😴</div>
      <p class="text-[13px] leading-[1.3] text-[#4f5468]">
        You have no bookmarks at this moment
      </p>
      <button class="mt-8 text-[14px] text-[#2d3248] underline">Sync from another browser?</button>
    </div>

    <footer class="absolute inset-x-0 bottom-0 border-t border-[#d9d9de] bg-[#f3f3f4] px-4 py-4">
      <div class="mx-auto flex max-w-[300px] items-center justify-between">
        <button class="flex w-[132px] items-center justify-center gap-2 rounded-full bg-[#e6e6e8] py-2 text-[12px] text-[#232742]">
          <span>🔖</span>
          Bookmarks
        </button>
        <button
          class="flex items-center gap-2 py-2 text-[12px] text-[#8a8e9e]"
          @click="emit('open-folders')"
        >
          <span>📁</span>
          Folders
        </button>
      </div>
    </footer>
  </div>
</template>
