import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BoosterPack from '@/components/booster/BoosterPack.vue'

describe('BoosterPack', () => {
  it('renders the name, the info line and the image', () => {
    const wrapper = mount(BoosterPack, {
      props: { name: 'Brasier Ancestral', info: '5 cartes · Feu', image: '/media/3.png' },
    })
    expect(wrapper.text()).toContain('Brasier Ancestral')
    expect(wrapper.text()).toContain('5 cartes · Feu')
    expect(wrapper.get('img').attributes('src')).toBe('/media/3.png')
  })

  it('is small by default and large on request', () => {
    const props = { name: 'a', info: 'b', image: 'c' }
    expect(mount(BoosterPack, { props }).classes()).toContain('booster-pack--sm')
    expect(mount(BoosterPack, { props: { ...props, size: 'lg' } }).classes()).toContain(
      'booster-pack--lg',
    )
  })
})
