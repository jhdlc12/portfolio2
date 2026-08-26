<script setup>
import { ref } from "vue";

import Hero from "./components/Hero.vue";
import Navbar from "./components/Navbar.vue";
import About from "./components/About.vue";
import Projects from "./components/Projects.vue";
import Contact from "./components/Contact.vue";
import Footer from "./components/Footer.vue";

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
    <Projects />
    <Contact />
    <Footer />
  </div>
</template>

<style scoped></style>
