import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MovieCard from './MovieCard.vue'
import type { Movie } from '../types'

const movie: Movie = {
  id: 1,
  title: '千与千寻',
  year: 2001,
  rating: 9.3,
  watched: false,
}

describe('MovieCard', () => {
  it('renders the movie title, year, rating, and watch state', () => {
    const wrapper = mount(MovieCard, { props: { movie } })

    expect(wrapper.get('[data-test="title"]').text()).toBe('千与千寻')
    expect(wrapper.get('[data-test="year"]').text()).toBe('2001')
    expect(wrapper.text()).toContain('★ 9.3')
    expect(wrapper.text()).toContain('待观看')
  })

  it('emits the numeric movie id when the watch button is clicked', async () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    await wrapper.get('[data-test="toggle"]').trigger('click')

    expect(wrapper.emitted('toggle')).toEqual([[1]])
  })

  it('updates its rendered title when the movie prop changes', async () => {
    const wrapper = mount(MovieCard, { props: { movie } })
    await wrapper.setProps({ movie: { ...movie, title: '海街日记' } })

    expect(wrapper.get('[data-test="title"]').text()).toBe('海街日记')
  })
})
