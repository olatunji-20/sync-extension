<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import FoldersScreen from "./components/FoldersScreen.vue";
import HomeScreen from "./components/HomeScreen.vue";
import LoadingScreen from "./components/LoadingScreen.vue";
import SignInScreen from "./components/SignInScreen.vue";

type Screen = "sign-in" | "loading" | "home" | "folders";

const screen = ref<Screen>("sign-in");

let loadingTimer: number | null = null;

function moveToHomeAfterLoading(): void {
  loadingTimer = window.setTimeout(() => {
    screen.value = "home";
  }, 1800);
}

function signIn(payload: { email: string; password: string; rememberMe: boolean }): void {
  console.info("Sign in clicked", {
    email: payload.email,
    hasPassword: Boolean(payload.password),
    rememberMe: payload.rememberMe
  });
  screen.value = "loading";
  moveToHomeAfterLoading();
}

function openFolders(): void {
  screen.value = "folders";
}

function openBookmarks(): void {
  screen.value = "home";
}

onBeforeUnmount(() => {
  if (loadingTimer !== null) {
    window.clearTimeout(loadingTimer);
  }
});
</script>

<template>
  <main class="h-[900px] w-[300px] bg-[#f3f3f4] text-[#222642]">
    <SignInScreen v-if="screen === 'sign-in'" @sign-in="signIn" />
    <LoadingScreen v-else-if="screen === 'loading'" />
    <HomeScreen v-else-if="screen === 'home'" @open-folders="openFolders" />
    <FoldersScreen v-else @open-bookmarks="openBookmarks" />
  </main>
</template>
