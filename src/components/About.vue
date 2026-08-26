<script setup>
import AnimatedSection from "./AnimatedSection.vue";
import { STATS, SKILLS } from "../constants/about.js";
</script>

<template>
  <section id="about" class="scroll-mt-[60px] py-6 px-6 pb-26">
    <div class="max-w-6xl mx-auto">
      <SectionLabel number="01" label="About" />

      <div class="grid md:grid-cols-5 gap-16 lg:gap-24 items-start">
        <!-- About -->
        <AnimatedSection class="md:col-span-3" :delay="100">
          <h2
            class="font-display text-4xl lg:text-5xl font-bold leading-[1.08] mb-10"
          >
            Web Developer,
            <br />
            <span class="text-muted-foreground font-light">
              building with purpose.
            </span>
          </h2>

          <div
            class="space-y-5 text-muted-foreground leading-[1.85] text-[15px]"
          >
            <p>
              I'm a web developer with 3 years of professional experience
              building and maintaining web applications. I work across the
              stack, with a strong focus on frontend development, thoughtful UI
              implementation, and creating reliable solutions for real-world
              business needs.
            </p>

            <p>
              I enjoy working across the stack, from translating designs into
              polished interfaces to building APIs, integrating services, and
              working with data. I'm particularly interested in creating
              software that is practical, maintainable, and easy for people to
              use.
            </p>

            <p>
              Always learning, always building, and always looking for the next
              problem worth solving.
            </p>
          </div>

          <div
            class="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-border"
          >
            <div v-for="stat in STATS" :key="stat.label">
              <p class="font-display text-3xl font-bold text-foreground mb-1">
                {{ stat.value }}
              </p>

              <p
                class="font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
              >
                {{ stat.label }}
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection class="md:col-span-2" :delay="250">
          <div v-for="group in SKILLS" :key="group.category" class="space-y-8">
            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="text-muted-foreground">
                  <i :class="group.icon"></i>
                </span>

                <h3
                  class="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase"
                >
                  {{ group.category }}
                </h3>
              </div>

              <div class="flex flex-wrap gap-2 mb-3">
                <span
                  v-for="item in group.items"
                  :key="item"
                  class="px-3 py-1.5 text-[13px] rounded-lg bg-secondary text-secondary-foreground border border-border hover:border-accent/40 hover:text-foreground transition-all cursor-default"
                >
                  {{ item }}
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
