import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BoosterPurchase from '@/components/booster/BoosterPurchase.vue'

describe('BoosterPurchase', () => {
  it('shows the price in SlopCOIN', () => {
    const wrapper = mount(BoosterPurchase, { props: { price: 1250 } })
    expect(wrapper.text()).toContain('/ booster')
    // fr-FR groups thousands with a narrow no-break space
    expect(wrapper.text().replace(/\s/g, ' ')).toContain('1 250 SlopCOIN')
  })

  it('emits buy when the button is clicked', async () => {
    const wrapper = mount(BoosterPurchase, { props: { price: 250 } })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('buy')).toHaveLength(1)
  })

  it('disables the button and explains why when the purchase is not available', () => {
    const wrapper = mount(BoosterPurchase, { props: { price: 250, disabled: true } })
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
    expect(wrapper.text()).toContain("L'achat sera bientôt disponible.")
  })
})
