import { defineStore } from 'pinia'

export const useUi = defineStore('ui', {
  state: () => ({ menuOpen: false, service: 0, smile: 0 }),
})
