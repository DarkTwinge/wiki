<script setup lang="ts">
// A live Markdown editor for contributors: type on the left, see the wiki rendering on the right.
// It uses the same renderer and components (callouts, tabs, cards...) as the real pages.
// Everything happens in the browser; the text is only kept in this browser's local storage.

import { localComponentLoaders } from '#content/components'

const STORAGE_KEY = 'imy-wiki-playground'

// The wiki's own content components (such as ::youtube) aren't registered globally, so the
// runtime renderer can't find them by name. Hand it the same loaders the real pages use.
const contentComponents = Object.fromEntries(
  Object.entries(localComponentLoaders)
    .filter(([name]) => name !== 'MarkdownPlayground')
    .map(([name, load]) => [name, defineAsyncComponent(load)]),
)

const SAMPLE = `## My page heading

Type here and the preview updates as you go. You can use **bold**, *italic* and \`inline code\`.

- A bullet point
  - A sub-point
- Another bullet point

1. A numbered step
2. Another step

::tip
Notes, tips, warnings, tabs, cards and more all work here too. See the [Formatting Guide](/contribute/formatting-guide) for everything you can use.
::

| Column one | Column two |
| --- | --- |
| A cell | Another cell |
`

const source = ref(SAMPLE)
// The preview follows the editor with a short delay so it doesn't re-render on every keystroke.
const preview = ref(SAMPLE)

let timer: ReturnType<typeof setTimeout> | undefined
watch(source, (value) => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    preview.value = value
    try {
      localStorage.setItem(STORAGE_KEY, value)
    }
    catch {
      // Storage can be unavailable (private browsing); the playground still works without it.
    }
  }, 300)
})

// Restore after hydration has finished: a change made while the page is still hydrating is
// ignored by the preview, which would leave it showing the example instead of the saved text.
onNuxtReady(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== null) {
      source.value = saved
      preview.value = saved
    }
  }
  catch {
    // Ignore: start from the sample.
  }
})

onBeforeUnmount(() => clearTimeout(timer))

const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(source.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

function reset() {
  source.value = SAMPLE
}

function clear() {
  source.value = ''
}
</script>

<template>
  <div class="not-prose my-6">
    <div class="mb-3 flex flex-wrap items-center gap-2">
      <UButton
        :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
        :label="copied ? 'Copied' : 'Copy Markdown'"
        color="primary"
        variant="soft"
        size="sm"
        @click="copy"
      />
      <UButton
        icon="i-lucide-rotate-ccw"
        label="Reset to example"
        color="neutral"
        variant="ghost"
        size="sm"
        @click="reset"
      />
      <UButton
        icon="i-lucide-eraser"
        label="Clear"
        color="neutral"
        variant="ghost"
        size="sm"
        @click="clear"
      />
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <div class="flex flex-col">
        <p class="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
          Markdown
        </p>
        <textarea
          v-model="source"
          aria-label="Markdown"
          spellcheck="true"
          class="h-[70vh] min-h-80 w-full resize-y rounded-md border border-default bg-elevated/50 p-3 font-mono text-sm leading-relaxed text-default focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div class="flex flex-col">
        <p class="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
          Preview
        </p>
        <div class="h-[70vh] min-h-80 overflow-auto rounded-md border border-default p-4">
          <MDC
            v-if="preview.trim()"
            v-slot="{ body, data }"
            :value="preview"
          >
            <MDCRenderer
              v-if="body"
              :body="body"
              :data="data"
              :components="contentComponents"
              class="*:first:mt-0"
            />
          </MDC>
          <p
            v-else
            class="text-sm text-muted"
          >
            The preview appears here once you type something.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
