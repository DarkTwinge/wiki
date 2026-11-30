export default defineAppConfig({
  ui: {
    colors: {
      primary: 'amber',
      neutral: 'stone',
    },
    contentNavigation: {
      slots: {
        // A little more breathing room between sidebar entries (default is py-1.5).
        link: 'py-2',
      },
    },
  },
})
