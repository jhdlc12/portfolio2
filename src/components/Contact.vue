<script setup>
import { ref } from "vue";
import AnimatedSection from "./AnimatedSection.vue";
import { sendContactEmail } from "@/services/emailService.js";

const formStatus = ref("idle");
const form = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const handleFormSubmit = async () => {
  formStatus.value = "sending";

  try {
    await sendContactEmail(form.value);

    formStatus.value = "sent";

    form.value = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    setTimeout(() => {
      formStatus.value = "idle";
    }, 4000);
  } catch (error) {
    console.error("EmailJS error:", error);

    formStatus.value = "error";

    setTimeout(() => {
      formStatus.value = "idle";
    }, 4000);
  }
};
</script>
<template>
  <section id="contact" class="scroll-mt-[60px] py-24 px-6">
    <div class="max-w-6xl mx-auto">
      <SectionLabel number="03" label="Contact" />

      <div class="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
        <AnimatedSection :delay="100">
          <h2
            class="font-display text-4xl lg:text-5xl font-bold leading-[1.08] mb-7"
          >
            Let's work
            <br />
            <span class="text-muted-foreground font-light"> together. </span>
          </h2>
          <p class="text-muted-foreground leading-[1.85] text-[15px] mb-10">
            I'm open to opportunities, collaborations, or just a good
            conversation about tech. Whether you have a project in mind or just
            want to connect — my inbox is always open.
          </p>

          <div class="space-y-4">
            <a
              href="mailto:jhdlc12@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors group"
            >
              <div
                class="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:border-accent/50 group-hover:bg-accent/5 transition-all flex-shrink-0"
              >
                <i class="fa-solid fa-envelope w-4 h-4"></i>
              </div>
              jhdlc12@gmail.com
            </a>
            <div
              class="flex items-center gap-3.5 text-[13px] text-muted-foreground"
            >
              <div
                class="w-9 h-9 rounded-full border border-border flex items-center justify-center flex-shrink-0"
              >
                <i class="fa-solid fa-location-dot w-4 h-4"></i>
              </div>
              Philippines · Open to Remote
            </div>
            <a
              href="https://github.com/jhdlc12"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors group"
            >
              <div
                class="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:border-accent/50 group-hover:bg-accent/5 transition-all flex-shrink-0"
              >
                <i class="fa-brands fa-github w-4 h-4"></i>
              </div>
              github.com/jhdlc12
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection :delay="230">
          <form @submit.prevent="handleFormSubmit" class="space-y-5">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  class="block font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase mb-2"
                >
                  Name
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Your name"
                  required
                  class="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-[13px] placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/40 transition-all"
                />
              </div>
              <div>
                <label
                  class="block font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase mb-2"
                >
                  Email
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  class="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-[13px] placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/40 transition-all"
                />
              </div>
            </div>
            <div>
              <label
                class="block font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase mb-2"
              >
                Subject
              </label>
              <input
                v-model="form.subject"
                type="text"
                placeholder="What's this about?"
                class="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-[13px] placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/40 transition-all"
              />
            </div>
            <div>
              <label
                class="block font-mono text-[9px] tracking-[0.25em] text-muted-foreground uppercase mb-2"
              >
                Message
              </label>
              <textarea
                v-model="form.message"
                :rows="6"
                placeholder="Tell me about your project, an opportunity, or just say hi..."
                required
                class="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-[13px] placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/40 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              :disabled="formStatus === 'sending' || formStatus === 'sent'"
              :class="[
                'w-full py-3.5 rounded-xl text-sm font-semibold transition-all',
                formStatus === 'sent'
                  ? 'bg-accent text-white cursor-default'
                  : formStatus === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-foreground text-background hover:opacity-75',
              ]"
            >
              {{
                formStatus === "sending"
                  ? "Sending..."
                  : formStatus === "sent"
                    ? "Message Sent!"
                    : formStatus === "error"
                      ? "Failed — Try Again"
                      : "Send Message"
              }}
            </button>
          </form>
        </AnimatedSection>
      </div>
    </div>
  </section>
</template>
