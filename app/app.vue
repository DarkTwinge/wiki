<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('content'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('content'), {
  server: false,
})

provide('navigation', navigation)

// The sidebar (and the mobile menu) show the whole tree, with every section
// collapsed except the one containing the current page.
const route = useRoute()
const sidebarNavigation = computed(() => withOpenState(navigation.value ?? [], route.path))
provide('sidebarNavigation', sidebarNavigation)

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
