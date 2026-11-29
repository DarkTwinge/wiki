<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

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

useSeoMeta({
  title: page.value.title,
  description: page.value.description,
})
</script>

<template>
  <UPage v-if="page">
    <template #left>
      <UPageAside>
        <UContentNavigation
          :navigation="navigation ?? []"
          highlight
        />
      </UPageAside>
    </template>

    <UPageHeader
      :title="page.title"
      :description="page.description"
    />

    <UPageBody>
      <UAlert
        v-if="page.status === 'needs-review'"
        color="warning"
        variant="subtle"
        icon="i-lucide-triangle-alert"
        title="Imported from the legacy wiki (2007)"
        description="This page may be out of date and is waiting to be reviewed."
        class="mb-8"
        :actions="page.source
          ? [{ label: 'View original', to: page.source, target: '_blank', color: 'warning', variant: 'outline' }]
          : []"
      />

      <ContentRenderer :value="page" />

      <USeparator v-if="surround?.some(Boolean)" />
      <UContentSurround :surround="surround ?? []" />
    </UPageBody>

    <template
      v-if="page.body?.toc?.links?.length"
      #right
    >
      <UContentToc :links="page.body.toc.links" />
    </template>
  </UPage>
</template>
