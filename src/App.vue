<script setup lang="ts">
import { onMounted, ref } from 'vue'
import MovieList from './components/MovieList.vue'
import { fetchMovies } from './api/movies'
import { useMovies } from './composables/useMovies'
import type { RequestStatus } from './types'

const { movies, toggle } = useMovies()
const status = ref<RequestStatus>('loading')

async function loadMovies(): Promise<void> {
  status.value = 'loading'
  try {
    movies.value = await fetchMovies()
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}

onMounted(loadMovies)
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <a class="wordmark" href="#top" aria-label="回到页面顶部">
        <span class="wordmark__icon">f</span>
        <span>frame<span class="wordmark__dot">.</span>by</span>
      </a>
      <nav class="top-nav" aria-label="主导航">
        <a class="top-nav__active" href="#collection">片单</a>
        <a href="#practice">练习笔记</a>
      </nav>
      <span class="header-note"><span class="status-dot" /> TYPE SAFE, TESTED</span>
    </header>

    <main id="top" class="page-wrap">
      <section class="hero" aria-labelledby="page-title">
        <div class="hero__copy">
          <p class="eyebrow">A LITTLE LAB FOR BIG IDEAS <span>✳</span></p>
          <h1 id="page-title">给喜欢的<br /><em>故事</em>留个位置。</h1>
          <p class="hero__description">一个小小的观影清单，也是 TypeScript 与 Vitest 的练习场。每部电影都有类型，每次互动都有测试。</p>
          <a class="hero__link" href="#collection">去看看片单 <span aria-hidden="true">↘</span></a>
        </div>
        <div class="hero-art" aria-label="电影票与胶片插画" role="img">
          <div class="hero-art__sun" />
          <div class="hero-art__ticket">
            <span class="ticket-label">ADMIT ONE</span>
            <span class="ticket-star">✳</span>
            <span class="ticket-title">MOVIE<br />NIGHT</span>
            <span class="ticket-meta">NO. 005 — 2026</span>
          </div>
          <div class="hero-art__orb">✳</div>
          <span class="hero-art__caption">KEEP A GOOD STORY CLOSE</span>
        </div>
        <div class="hero__index"><span>01</span><span class="hero__index-line" /><span>03</span></div>
      </section>

      <section id="collection" class="collection-wrap" aria-live="polite">
        <div v-if="status === 'loading'" class="request-state" data-test="loading">正在整理片单 <span class="loading-mark">✳</span></div>
        <div v-else-if="status === 'error'" class="request-state request-state--error" data-test="error">
          <span>片单暂时没能打开，稍后再试试看。</span>
          <button class="text-button" type="button" data-test="retry" @click="loadMovies">重新加载 ↗</button>
        </div>
        <MovieList v-else :movies="movies" @toggle="toggle" />
      </section>

      <section id="practice" class="practice-note">
        <div class="practice-note__mark">TS<br /><span>+</span><br />VT</div>
        <div>
          <p class="eyebrow">UNDER THE HOOD</p>
          <h2>类型守住边界，测试守住行为。</h2>
          <p>组件 props 与事件都有明确类型；片单组合式函数负责添加、切换和持久化；接口请求在测试里完全 mock。向下滚动的每一步，都有一条断言陪着。</p>
        </div>
        <div class="practice-tags"><span>Vue 3</span><span>TypeScript</span><span>Vitest</span></div>
      </section>
      <footer class="page-footer"><span>FRAME.BY — EXPERIMENT 05</span><span>MADE FOR THE LOVE OF GOOD STORIES <span class="footer-star">✳</span></span></footer>
    </main>
  </div>
</template>
