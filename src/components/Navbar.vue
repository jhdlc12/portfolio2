<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useScrollTo } from "@/composables/useScrollTo";

defineProps({
  isDark: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(["toggle-theme"]);
const mobileMenuOpen = ref(false);
const scrolled = ref(false);

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const setMobileMenuOpen = (value) => {
  mobileMenuOpen.value = value;
};
const toggleTheme = () => {
  emit("toggle-theme");
};

const { scrollTo } = useScrollTo();

const navLinks = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];
</script>
<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-background/85 backdrop-blur-lg border-b border-border'
        : 'bg-transparent border-b border-transparent',
    ]"
  >
    <div
      class="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between"
    >
      <button
        @click="scrollTo('hero')"
        class="font-mono text-xs font-semibold tracking-[0.2em] uppercase hover:opacity-60 transition-opacity cursor-pointer"
      >
        <span class="text-accent">&lt;</span>
        jhdlc.porfolio
        <span class="text-accent">/&gt;</span>
      </button>

      <nav class="hidden md:flex items-center gap-8">
        <button
          v-for="link in navLinks"
          :key="link.id"
          @click="scrollTo(link.id)"
          class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {{ link.label }}
        </button>

        <button
          @click="toggleTheme"
          aria-label="Toggle theme"
          class="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all cursor-pointer"
        >
          <i v-if="isDark" class="fa-solid fa-sun"></i>
          <i v-else class="fa-solid fa-moon"></i>
        </button>
      </nav>

      <div class="flex md:hidden items-center gap-2">
        <button
          @click="toggleTheme"
          aria-label="Toggle theme"
          class="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all cursor-pointer"
        >
          <i v-if="isDark" class="fa-solid fa-sun"></i>
          <i v-else class="fa-solid fa-moon"></i>
        </button>
        <button
          @click="setMobileMenuOpen(!mobileMenuOpen)"
          aria-label="Toggle menu"
          class="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all cursor-pointer"
        >
          <i v-if="mobileMenuOpen" class="fa-solid fa-times"></i>
          <i v-else class="fa-solid fa-bars"></i>
        </button>
      </div>
    </div>

    <div
      :class="[
        'md:hidden overflow-hidden transition-all duration-300 bg-background/95 backdrop-blur-lg',
        mobileMenuOpen ? 'max-h-48 border-b border-border' : 'max-h-0',
      ]"
    >
      <nav class="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-4">
        <button
          v-for="link in navLinks"
          :key="link.id"
          @click="scrollTo(link.id)"
          class="text-sm font-medium text-left text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {{ link.label }}
        </button>
      </nav>
    </div>
  </header>
</template>
