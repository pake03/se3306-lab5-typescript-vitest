import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.vue'
import { seedMovies } from './data/movies'

vi.mock('./api/movies', () => ({
  fetchMovies: vi.fn(),
}))

import { fetchMovies } from './api/movies'

const mockedFetchMovies = vi.mocked(fetchMovies)

describe('App API states', () => {
  beforeEach(() => {
    mockedFetchMovies.mockReset()
  })

  it('shows the mocked movie list after a successful request', async () => {
    mockedFetchMovies.mockResolvedValue(seedMovies)
    const wrapper = mount(App)
    expect(wrapper.get('[data-test="loading"]').text()).toContain('正在整理片单')

    await flushPromises()

    expect(wrapper.find('[data-test="error"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('千与千寻')
    expect(mockedFetchMovies).toHaveBeenCalledOnce()
  })

  it('shows an error and retries after a rejected request', async () => {
    mockedFetchMovies.mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(seedMovies)
    const wrapper = mount(App)
    await flushPromises()
    expect(wrapper.get('[data-test="error"]').text()).toContain('片单暂时没能打开')

    await wrapper.get('[data-test="retry"]').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-test="error"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('千与千寻')
    expect(mockedFetchMovies).toHaveBeenCalledTimes(2)
  })
})
