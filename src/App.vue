<script setup>
import Navbar from "./components/Navbar.vue";
import { ref } from "vue";

const isDark = ref(true);
const toggleTheme = () => {
  isDark.value = !isDark.value;
};
</script>

<template>
  <div
    :class="[
      'min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden',
      { dark: isDark },
    ]"
  >
    <Navbar :is-dark="isDark" @toggle-theme="toggleTheme" />
  </div>
</template>

<style scoped></style>
