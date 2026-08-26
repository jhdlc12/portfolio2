<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  delay: {
    type: Number,
    default: 0,
  },
});

const element = ref(null);
const visible = ref(false);

onMounted(() => {
  const observer = new IntersectionObserver(
    // use this if you want the animation to trigger every time the element comes into view
    // ([entry]) => {
    //   visible.value = entry.isIntersecting;
    // },
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true;
        observer.disconnect();
      }
    },
    {
      threshold: 0.15,
    },
  );

  if (element.value) {
    observer.observe(element.value);
  }
});
</script>

<template>
  <div
    ref="element"
    :style="{ transitionDelay: `${delay}ms` }"
    :class="[
      'transition-all duration-700 ease-out',
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
    ]"
  >
    <slot />
  </div>
</template>
