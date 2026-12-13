import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MovieList from './MovieList.vue'
import { seedMovies } from '../data/movies'

describe('MovieList', () => {
  it('loads three more movies without exceeding the list length', async () => {
    const wrapper = mount(MovieList, { props: { movies: seedMovies } })
    expect(wrapper.findAll('article.movie-card')).toHaveLength(3)

    await wrapper.get('[data-test="load-more"]').trigger('click')
    expect(wrapper.findAll('article.movie-card')).toHaveLength(6)
    expect(wrapper.find('[data-test="load-more"]').exists()).toBe(false)
  })

  it('filters by title and shows an empty state for no matches', async () => {
    const wrapper = mount(MovieList, { props: { movies: seedMovies } })
    await wrapper.get('[data-test="search"]').setValue('not-a-movie')

    expect(wrapper.get('[data-test="empty"]').text()).toContain('没有找到')
    expect(wrapper.findAll('article.movie-card')).toHaveLength(0)
  })

  it('forwards a card toggle event with its numeric id', async () => {
    const wrapper = mount(MovieList, { props: { movies: seedMovies } })
    await wrapper.get('[data-test="toggle"]').trigger('click')

    expect(wrapper.emitted('toggle')).toEqual([[1]])
  })
})
