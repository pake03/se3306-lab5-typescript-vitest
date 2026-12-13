<script setup lang="ts">
import type { Movie } from '../types'

withDefaults(defineProps<{
  movie: Movie
  size?: 'sm' | 'md' | 'lg'
}>(), {
  size: 'md',
})

const emit = defineEmits<{
  toggle: [id: number]
}>()
</script>

<template>
  <article class="movie-card" :class="`movie-card--${size}`" :data-test="`movie-${movie.id}`">
    <div class="movie-card__topline">
      <span class="movie-card__year" data-test="year">{{ movie.year }}</span>
      <span class="movie-card__rating">★ {{ movie.rating.toFixed(1) }}</span>
    </div>
    <h3 data-test="title">{{ movie.title }}</h3>
    <div class="movie-card__bottomline">
      <span class="watch-state" :class="{ 'watch-state--done': movie.watched }">
        {{ movie.watched ? '已经看过' : '待观看' }}
      </span>
      <button
        class="text-button"
        type="button"
        :aria-label="`${movie.watched ? '标记未看' : '标记已看'}：${movie.title}`"
        data-test="toggle"
        @click="emit('toggle', movie.id)"
      >
        {{ movie.watched ? '撤销' : '标记已看' }} <span aria-hidden="true">↗</span>
      </button>
    </div>
  </article>
</template>
