<script setup>
import { ref } from "vue";
import {
  PROJECTS_CATEGORIES,
  CATEGORY_ICONS,
  PROJECTS,
} from "@/constants/projects.js";
import AnimatedSection from "./AnimatedSection.vue";

const activeCategory = ref("All");
const setActiveCategory = (category) => {
  activeCategory.value = category;
};

const filteredProjects =
  activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);
</script>
<template>
  <section
    id="projects"
    class="scroll-mt-[60px] py-6 px-6 relative overflow-hidden"
  >
    <div class="absolute inset-0 bg-secondary/20 pointer-events-none" />

    <div class="max-w-6xl mx-auto relative">
      <SectionLabel number="02" label="Projects" />

      <AnimatedSection :delay="80">
        <div
          class="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-10"
        >
          <h2
            class="font-display text-4xl lg:text-5xl font-bold leading-[1.08]"
          >
            Things I've built
            <br />
            <span class="text-muted-foreground font-light">
              while learning.
            </span>
          </h2>
          <p
            class="text-[13px] text-muted-foreground max-w-[260px] leading-relaxed sm:text-right"
          >
            All projects below are learning exercises — not production-ready.
            They demonstrate real skills and genuine exploration.
          </p>
        </div>
      </AnimatedSection>

      <!-- <AnimatedSection :delay="160">
        <div class="flex flex-wrap gap-2 mb-12">
          <button
            v-for="cat in PROJECTS_CATEGORIES"
            key="{cat}"
            @click="setActiveCategory(cat)"
            :class="[
              'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all border',
              activeCategory === cat
                ? 'bg-foreground text-background border-foreground'
                : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/20',
            ]"
          >
            <i :class="CATEGORY_ICONS[cat]"></i> {{ cat }}
          </button>
          <span
            class="font-mono text-[10px] text-muted-foreground self-center ml-2"
          >
            {{ filteredProjects.length }} project{{
              filteredProjects.length !== 1 ? "s" : ""
            }}
          </span>
        </div>
      </AnimatedSection> -->

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatedSection v-for="project in PROJECTS" key="project.id">
          <article
            class="group bg-card border border-border rounded-2xl overflow-hidden hover:border-foreground/15 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:hover:shadow-black/40 flex flex-col h-full"
          >
            <div class="relative overflow-hidden h-44 bg-muted flex-shrink-0">
              <img
                :src="project.image"
                :alt="`${project.title} screenshot`"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500"
              />

              <div
                class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500"
              />

              <span
                class="absolute top-3 right-3 inline-flex items-center gap-1 font-mono text-[9px] px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-muted-foreground border border-border/50"
              >
                <i :class="CATEGORY_ICONS[project.category]"></i>
                {{ project.category }}
              </span>
            </div>

            <div class="p-5 flex flex-col flex-1">
              <div class="flex items-start justify-between gap-2 mb-2">
                <h3 class="font-display font-semibold text-[15px] leading-snug">
                  {{ project.title }}
                </h3>
                <!-- <span
                  class="font-mono text-[10px] text-muted-foreground flex-shrink-0 mt-0.5"
                >
                  {{ project.year }}
                </span> -->
              </div>

              <p
                class="text-[13px] text-muted-foreground leading-relaxed mb-4 flex-1"
              >
                {{ project.description }}
              </p>

              <div class="flex flex-wrap just gap-1.5 mb-4">
                <span
                  v-for="t in project.tech"
                  key="t"
                  class="font-mono text-[10px] px-2 py-0.5 rounded bg-secondary text-muted-foreground"
                >
                  {{ t }}
                </span>
              </div>

              <div
                class="flex items-center justify-between pt-4 border-t border-border"
              >
                <span
                  class="font-mono text-[9px] text-muted-foreground/60 italic"
                >
                  Learning project · Not production ready
                </span>
                <a
                  :href="project.url"
                  target="_blank"
                  aria-label="View on GitHub"
                  class="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i class="fa fa-external-link w-4 h-4"></i>
                </a>
              </div>
            </div>
          </article>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
