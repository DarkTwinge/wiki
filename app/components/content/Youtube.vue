<script setup lang="ts">
const props = defineProps<{
  videoId: string
  title: string
}>()

// The player stays unloaded until play, so the homepage does not pull in YouTube on arrival.
const playing = ref(false)

const thumbnail = computed(() => `https://i.ytimg.com/vi/${props.videoId}/sddefault.jpg`)
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${props.videoId}`)
const embedUrl = computed(() => `https://www.youtube-nocookie.com/embed/${props.videoId}?autoplay=1&rel=0`)
</script>

<template>
  <figure
    class="not-prose my-5 overflow-hidden rounded-md border border-default bg-default"
    :class="playing ? undefined : 'sm:grid sm:grid-cols-[13.5rem_minmax(0,1fr)]'"
  >
    <div
      v-if="playing"
      class="relative aspect-video bg-black"
    >
      <iframe
        :src="embedUrl"
        :title="title"
        class="absolute inset-0 size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      />
    </div>
    <button
      v-else
      type="button"
      class="group relative min-h-36 w-full cursor-pointer focus-visible:outline-3 focus-visible:outline-primary"
      :aria-label="`Play ${title}`"
      @click="playing = true"
    >
      <img
        :src="thumbnail"
        alt=""
        width="640"
        height="480"
        decoding="async"
        class="absolute inset-0 size-full object-cover"
      >
      <span class="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />
      <span class="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-inverted shadow-md transition-transform group-hover:scale-105">
        <UIcon
          name="i-lucide-play"
          class="size-5 translate-x-px"
        />
      </span>
    </button>

    <figcaption class="flex flex-col justify-center gap-1 p-4 sm:p-5">
      <p class="font-semibold text-highlighted">
        {{ title }}
      </p>
      <div class="text-[15px] text-pretty text-muted">
        <slot mdc-unwrap="p" />
      </div>
      <ULink
        :to="watchUrl"
        target="_blank"
        class="mt-1 self-start text-sm font-medium text-primary underline underline-offset-2"
      >
        Watch on YouTube
      </ULink>
    </figcaption>
  </figure>
</template>
