<template>
  <!-- Decorative Meepy avatar (blinking), as in the hero bubble of the design. -->
  <span aria-hidden="true" class="bg-lp-meepy flex size-10 shrink-0 overflow-hidden rounded-full">
    <svg width="40" height="40" viewBox="0 0 100 100">
      <g transform="translate(8 12) scale(.84)" class="stroke-lp-ink" stroke-width="2.4">
        <path d="M12 100 C14 80 30 72 50 72 C70 72 86 80 88 100 Z" class="fill-sun" />
        <circle cx="50" cy="50" r="23" class="fill-sun" />
        <g class="meepy-eyes" stroke="none">
          <circle cx="42.5" cy="49" r="3" class="fill-lp-ink" />
          <circle cx="57.5" cy="49" r="3" class="fill-lp-ink" />
        </g>
        <path d="M43 57 q7 5 14 0" stroke-width="2.8" fill="none" stroke-linecap="round" />
        <circle cx="36" cy="56" r="3.4" class="fill-accent" opacity="0.75" stroke="none" />
        <circle cx="64" cy="56" r="3.4" class="fill-accent" opacity="0.75" stroke="none" />
        <rect x="39" y="17" width="22" height="13" rx="3.5" class="fill-accent" transform="rotate(-8 50 23)" />
        <circle cx="50" cy="23.5" r="2" class="fill-white" stroke="none" />
      </g>
    </svg>
  </span>
</template>

<style scoped>
@keyframes blink {
  0%,
  40%,
  44%,
  100% {
    transform: scaleY(1);
  }
  42% {
    transform: scaleY(0.1);
  }
}

.meepy-eyes {
  transform-box: fill-box;
  transform-origin: center;
  animation: blink 4.6s ease infinite;
}

@media (prefers-reduced-motion: reduce) {
  .meepy-eyes {
    animation: none;
  }
}
</style>
