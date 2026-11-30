<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('content'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('content'), {
  server: false,
})

// Top-level sections shown in the header (the home page is reached via the logo).
const headerLinks = computed(() =>
  (navigation.value ?? [])
    .filter(item => item.path !== '/')
    .map(item => ({ label: item.title, to: item.path })),
)

provide('navigation', navigation)

// Mobile menu: the whole tree, with only the current branch open.
const route = useRoute()
const mobileNavigation = computed(() => withOpenState(navigation.value ?? [], route.path))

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
      <UNavigationMenu
        :items="headerLinks"
        variant="link"
      />

      <template #right>
        <UContentSearchButton />
        <UColorModeButton />
      </template>

      <template #body>
        <UContentNavigation
          :navigation="mobileNavigation"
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
