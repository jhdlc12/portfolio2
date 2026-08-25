<script setup>
import Hero from "./components/Hero.vue";
import Navbar from "./components/Navbar.vue";
import About from "./components/About.vue";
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
    <Hero />
    <About />
  </div>
</template>

<style scoped></style>
