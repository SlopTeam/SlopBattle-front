import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import HeaderComponent from '@/components/layout/HeaderComponent.vue'

const stub = { template: '<div />' }

async function mountHeader() {
  const pinia = createPinia()
  setActivePinia(pinia)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: stub },
      { path: '/catalogue', name: 'catalogue', component: stub },
      { path: '/profile/collection', name: 'collection_list', component: stub },
      { path: '/boosters', name: 'booster_list', component: stub },
      { path: '/login', name: 'login', component: stub },
      { path: '/profile', name: 'profile', component: stub },
      { path: '/settings', name: 'settings', component: stub },
    ],
  })
  await router.push('/')
  return mount(HeaderComponent, { global: { plugins: [pinia, router] } })
}

describe('HeaderComponent', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows the private pages to a logged-out visitor, so the guard can send them to login', async () => {
    const wrapper = await mountHeader()
    const links = wrapper.findAll('nav a').map((link) => [link.text(), link.attributes('href')])
    expect(links).toEqual([
      ['Catalogue', '/catalogue'],
      ['Ma collection', '/profile/collection'],
      ['Ouvrir un booster', '/boosters'],
      ['Se connecter', '/login'],
    ])
  })
})
