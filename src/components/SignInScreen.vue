<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (event: "sign-in", payload: { email: string; password: string; rememberMe: boolean }): void;
}>();

const email = ref("");
const password = ref("");
const rememberMe = ref(false);

function submitSignIn(): void {
  emit("sign-in", {
    email: email.value,
    password: password.value,
    rememberMe: rememberMe.value
  });
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-[300px] flex-col px-4 pt-14">
    <div class="mx-auto mb-8 flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#f8c947] via-[#ef8ca6] to-[#7857ff]">
      <span class="text-[12px] text-white">✦</span>
    </div>

    <h1 class="mb-14 text-center text-[32px] font-semibold leading-none tracking-[-0.02em] text-[#252946]">
      Welcome back <span class="text-[24px]">👋</span>
    </h1>

    <form class="space-y-4.5" @submit.prevent="submitSignIn">
      <div class="space-y-2">
        <label for="email" class="text-[12px] font-semibold text-[#2b2f47]">Email Address</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="Example@g.com"
          class="h-[50px] w-full rounded-full border border-[#d7d7df] bg-transparent px-4 text-[12px] text-[#2f344f] placeholder:text-[#9ea2b1] focus:border-[#7f63ff] focus:outline-none"
        />
      </div>

      <div class="space-y-2">
        <label for="password" class="text-[12px] font-semibold text-[#2b2f47]">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Create your password"
          class="h-[50px] w-full rounded-full border border-[#d7d7df] bg-transparent px-4 text-[12px] text-[#2f344f] placeholder:text-[#9ea2b1] focus:border-[#7f63ff] focus:outline-none"
        />
      </div>

      <div class="flex items-center justify-between text-[11px]">
        <label class="flex items-center gap-2 text-[#34374a]">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="h-[15px] w-[15px] rounded border border-[#d7d7df] accent-[#6b4eff]"
          />
          Remember me
        </label>
        <button type="button" class="text-[#ff593e]">Forgot Password?</button>
      </div>

      <button
        type="submit"
        class="h-[46px] w-full rounded-full bg-gradient-to-r from-[#6b4eff] to-[#6448f2] text-[13px] font-medium text-white transition-opacity hover:opacity-95"
      >
        Login
      </button>
    </form>

    <div class="my-5 flex items-center gap-3 text-[11px] text-[#4d5164]">
      <div class="h-px flex-1 bg-[#dfdfe4]" />
      <span>OR</span>
      <div class="h-px flex-1 bg-[#dfdfe4]" />
    </div>

    <button
      type="button"
      class="flex h-[46px] items-center justify-center gap-2.5 rounded-full border border-[#d7d7df] bg-transparent text-[12px] font-medium text-[#2f344f]"
    >
      <span class="text-[18px]">🌐</span>
      Login with Google
    </button>

    <p class="mt-24 text-center text-[12px] text-[#7f8497]">
      Don’t have an account?
      <button type="button" class="font-semibold text-[#2c2f44]">✨ Create one ✨</button>
    </p>
  </div>
</template>
