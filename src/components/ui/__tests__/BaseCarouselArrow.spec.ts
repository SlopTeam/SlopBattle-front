import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseCarouselArrow from '@/components/ui/BaseCarouselArrow.vue'

describe('BaseCarouselArrow', () => {
  it('has a French label for each direction', () => {
    expect(
      mount(BaseCarouselArrow, { props: { direction: 'prev' } }).attributes('aria-label'),
    ).toBe('Booster précédent')
    expect(
      mount(BaseCarouselArrow, { props: { direction: 'next' } }).attributes('aria-label'),
    ).toBe('Booster suivant')
  })

  it('can be disabled', () => {
    const wrapper = mount(BaseCarouselArrow, {
      props: { direction: 'next' },
      attrs: { disabled: '' },
    })
    expect(wrapper.attributes('disabled')).toBeDefined()
  })
})
