<script setup>
const STATS = [
  { value: "8+", label: "Projects Built" },
  { value: "4", label: "Tech Domains" },
  { value: "∞", label: "Things to Learn" },
];
const SKILLS = [
  {
    category: "Frontend",
    icon: "fa-solid fa-globe w-4 h-4",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Mobile",
    icon: "fa-solid fa-mobile-screen-button w-4 h-4",
    items: ["React Native", "Expo", "Flutter", "Dart"],
  },
  {
    category: "Backend & CMS",
    icon: "fa-solid fa-server w-4 h-4",
    items: ["Node.js", "Express", "PHP", "REST APIs", "WordPress", "Sanity.io"],
  },
  {
    category: "Tools & Workflow",
    icon: "fa-solid fa-bolt w-4 h-4",
    items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Firebase"],
  },
];
</script>
<template>
  <section id="about" class="py-36 px-6">
    <div class="max-w-6xl mx-auto">
      <SectionLabel number="01" label="About" />

      <div class="grid md:grid-cols-5 gap-16 lg:gap-24 items-start">
        <AnimatedSection class="md:col-span-3" delay="{100}">
          <h2
            class="font-display text-4xl lg:text-5xl font-bold leading-[1.08] mb-10"
          >
            Associate developer,
            <br />
            <span class="text-muted-foreground font-light">
              full curiosity.
            </span>
          </h2>
          <div
            class="space-y-5 text-muted-foreground leading-[1.85] text-[15px]"
          >
            <p>
              I'm a web developer at the start of my journey — energized by
              building functional, clean, and user-friendly digital products. My
              focus is on front-end development, but I enjoy exploring whatever
              the project demands: mobile, backend, CMS, or desktop.
            </p>
            <p>
              Every project in this portfolio was built while learning. They are
              honest showcases of skill growth, not production apps. I believe
              in shipping things, breaking them, and building them better. That
              iterative mindset is what drives me.
            </p>
            <p>
              When I'm not coding, I'm exploring new frameworks, reading
              documentation, or tinkering with side projects that scratch my own
              itches.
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

        <AnimatedSection class="md:col-span-2" delay="{250}">
          <div v-for="group in SKILLS" :key="group.category" class="space-y-8">
            <div key="{group.category}">
              <div class="flex items-center gap-2 mb-3">
                <span class="text-muted-foreground"
                  ><i :class="group.icon"></i
                ></span>
                <h3
                  class="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase"
                >
                  {{ group.category }}
                </h3>
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="item in group.items"
                  key="{item}"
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
