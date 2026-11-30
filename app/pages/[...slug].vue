<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageBreadcrumb } from '@nuxt/content/utils'
import { mapContentNavigation } from '@nuxt/ui/utils/content'
import { normalizePath, withOpenState } from '~/utils/navigation'

const route = useRoute()
const navigation = inject<Ref<ContentNavigationItem[] | null>>('navigation')

const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData('surround-' + route.path, () => {
  return queryCollectionItemSurroundings('content', route.path)
})

// The sidebar only lists the section the reader is in (e.g. "Server Information").
// Pages that are not part of a multi-page section (home, Rules) get no sidebar.
const section = computed(() => {
  const current = normalizePath(route.path)
  const top = (navigation?.value ?? []).find(item =>
    item.path !== '/' && (current === item.path || current.startsWith(item.path + '/')),
  )
  return top?.children?.length ? top : null
})

// Only the groups containing the current page start open.
const sectionNavigation = computed(() =>
  withOpenState(section.value?.children ?? [], route.path),
)

const breadcrumb = computed(() =>
  mapContentNavigation(findPageBreadcrumb(navigation?.value ?? [], page.value?.path))
    .map(({ icon, ...link }) => link),
)

useSeoMeta({
  title: page.value.title,
  description: page.value.description,
})
</script>

<template>
  <UContainer v-if="page">
    <UPage>
      <template
        v-if="section"
        #left
      >
        <UPageAside>
          <p class="mb-3 text-sm font-semibold text-highlighted">
            {{ section.title }}
          </p>
          <UContentNavigation
            :navigation="sectionNavigation"
            highlight
          />
        </UPageAside>
      </template>

      <!-- No description here: Nuxt Content auto-generates one from the first paragraph,
           which would show the same text twice. It is still used for SEO meta tags above. -->
      <UPageHeader :title="page.title">
        <template
          v-if="breadcrumb.length > 1"
          #headline
        >
          <UBreadcrumb :items="breadcrumb" />
        </template>
      </UPageHeader>

      <UPageBody>
        <div
          v-if="page.status === 'needs-review'"
          class="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-warning"
        >
          <UIcon
            name="i-lucide-triangle-alert"
            class="size-4 shrink-0"
          />
          <span>Imported from the legacy wiki (2007), may be out of date.</span>
          <ULink
            v-if="page.source"
            :to="page.source"
            target="_blank"
            class="font-medium underline underline-offset-2"
          >
            View original
          </ULink>
        </div>

        <ContentRenderer :value="page" />

        <USeparator v-if="surround?.some(Boolean)" />
        <UContentSurround :surround="surround ?? []" />
      </UPageBody>

      <template
        v-if="(page.body?.toc?.links?.length ?? 0) > 1"
        #right
      >
        <UContentToc :links="page.body.toc.links" />
      </template>
    </UPage>
  </UContainer>
</template>
