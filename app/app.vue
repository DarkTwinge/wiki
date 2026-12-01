<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', async () => {
  const items = await queryCollectionNavigation('content', ['sidebar_position'])
  return sortBySidebarPosition(items ?? [])
})
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('content'), {
  server: false,
})

provide('navigation', navigation)

// The mobile menu shows the whole tree, with every section collapsed except the one
// containing the current page. (The desktop sidebar does the same in pages/[...slug].vue,
// from the page's own route, because this app-level route lags behind during navigation.)
const route = useRoute()
const sidebarNavigation = computed(() => withOpenState(navigation.value ?? [], route.path))

useHead({
  htmlAttrs: { lang: 'en' },
})
useSeoMeta({
  titleTemplate: '%s – In Mani Ylem',
  ogSiteName: 'In Mani Ylem',
})
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />

    <UHeader
      title="In Mani Ylem"
      to="/"
    >
      <template #right>
        <UContentSearchButton />
        <UColorModeButton />
      </template>

      <template #body>
        <UContentNavigation
          :navigation="sidebarNavigation"
          highlight
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <UFooter>
      <template #left>
        <p class="text-sm text-muted">
          In Mani Ylem – an Ultima Online shard
        </p>
      </template>
    </UFooter>

    <ClientOnly>
      <LazyUContentSearch
        :files="files ?? []"
        :navigation="navigation ?? []"
      />
    </ClientOnly>
  </UApp>
</template>
