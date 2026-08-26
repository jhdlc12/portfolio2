<script setup></script>
<template>
  <footer class="border-t border-border py-10 px-6">
    <div
      class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5"
    >
      <div
        class="flex items-center gap-2 font-mono text-[11px] text-muted-foreground"
      >
        <Terminal class="w-3.5 h-3.5" />
        <span>Web Developer · {{ new Date().getFullYear() }}</span>
      </div>

      <div class="flex items-center gap-3">
        <a
          href="https://github.com/jhdlc12"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          class="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all"
        >
          <i class="fa-brands fa-github w-4 h-4"></i>
        </a>
        <a
          href="mailto:jhdlc12@gmail.com"
          aria-label="Email"
          target="_blank"
          rel="noopener noreferrer"
          class="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all"
        >
          <i class="fa-solid fa-envelope w-4 h-4"></i>
        </a>
      </div>

      <p class="font-mono text-[11px] text-muted-foreground">
        Built with Vue · Tailwind CSS · Vite
      </p>
    </div>
  </footer>
</template>
