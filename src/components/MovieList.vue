<script setup lang="ts">
import { computed, ref } from 'vue'
import MovieCard from './MovieCard.vue'
import type { Movie } from '../types'

const props = defineProps<{ movies: Movie[] }>()
const emit = defineEmits<{ toggle: [id: number] }>()
const query = ref('')
const visibleCount = ref(3)

const filteredMovies = computed(() => props.movies.filter((movie) => (
  movie.title.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())
)))
const visibleMovies = computed(() => filteredMovies.value.slice(0, visibleCount.value))

function loadMore(): void {
  visibleCount.value = Math.min(visibleCount.value + 3, filteredMovies.value.length)
}
</script>

<template>
  <section class="collection" aria-labelledby="collection-title">
    <div class="collection__heading">
      <div>
        <p class="eyebrow">YOUR SMALL CINEMA</p>
        <h2 id="collection-title">片单 <span>{{ filteredMovies.length.toString().padStart(2, '0') }}</span></h2>
      </div>
      <label class="search-box">
        <span class="sr-only">搜索电影</span>
        <span aria-hidden="true">⌕</span>
        <input v-model="query" type="search" placeholder="搜索片名" data-test="search" />
      </label>
    </div>

    <div v-if="visibleMovies.length" class="movie-grid" data-test="movie-list">
      <MovieCard
        v-for="movie in visibleMovies"
        :key="movie.id"
        :movie="movie"
        @toggle="emit('toggle', $event)"
      />
    </div>
    <p v-else class="empty-state" data-test="empty">没有找到这部电影，换个关键词试试。</p>

    <div class="list-footer">
      <span>显示 {{ visibleMovies.length }} / {{ filteredMovies.length }}</span>
      <button
        v-if="visibleMovies.length < filteredMovies.length"
        class="load-more"
        type="button"
        data-test="load-more"
        @click="loadMore"
      >
        加载更多 <span aria-hidden="true">＋</span>
      </button>
      <span v-else class="list-footer__end">— 已经到底 —</span>
    </div>
  </section>
</template>
