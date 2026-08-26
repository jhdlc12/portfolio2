<script setup>
import { useScrollTo } from "@/composables/useScrollTo";

const { scrollTo } = useScrollTo();
</script>
<template>
  <section
    id="hero"
    class="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
  >
    <div
      class="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
    />
    <div
      class="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.07] dark:opacity-[0.12] bg-emerald-400 pointer-events-none"
    />
    <div
      class="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.06] dark:opacity-[0.10] bg-cyan-400 pointer-events-none"
    />

    <div class="max-w-6xl mx-auto w-full md:pt-24 pb-16">
      <div>
        <p
          class="font-mono text-[10px] tracking-[0.35em] text-muted-foreground uppercase mb-7"
        >
          — Web Developer
        </p>

        <h1
          class="font-display text-[clamp(3rem,10vw,7.5rem)] font-bold tracking-tight leading-[0.92] mb-8"
        >
          Building things
          <br />
          <span
            class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
          >
            for the web.
          </span>
        </h1>

        <p
          class="max-w-lg text-muted-foreground text-lg leading-relaxed mb-12 font-light"
        >
          <!-- I craft responsive web experiences, mobile apps, and digital tools.
          Currently learning, always building — turning ideas into working
          software one commit at a time. -->
          I build responsive web applications and digital tools with a focus on
          clean interfaces, practical solutions, and continuous improvement.
        </p>

        <div class="flex flex-wrap gap-4">
          <button
            @click="scrollTo('projects')"
            class="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-semibold rounded-full hover:opacity-75 transition-opacity"
          >
            View Projects
            <i class="fa fa-arrow-right"></i>
          </button>
          <button
            @click="scrollTo('contact')"
            class="inline-flex items-center gap-2 px-6 py-3 border border-border text-sm font-medium rounded-full hover:bg-secondary transition-colors"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
