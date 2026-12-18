<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

type CatalogItem = {
  id: number
  title: string
  description: string
  image_url: string
}

useSeoMeta({
  title: 'Каталог техники',
  description: 'Каталог техники с адаптивными изображениями и отложенной загрузкой медиа.',
})

const { data: items, pending, error } = await useFetch<CatalogItem[]>('/api/catalog')
const selectedItemId = ref<number | null>(null)

// The detail editor is downloaded only after the visitor opens a product card.
const LazyCatalogDetail = defineAsyncComponent(() => import('~/components/CatalogDetailPanel.vue'))

function openDetail(id: number) {
  selectedItemId.value = id
}
</script>

<template>
  <main class="catalog-page">
    <section class="catalog-hero">
      <div class="catalog-hero__copy">
        <p class="eyebrow">Учебный проект · Лабораторная работа № 6</p>
        <h1>Каталог техники</h1>
        <p>Подборка устройств для работы, творчества и повседневных задач.</p>
      </div>
      <img
        class="catalog-hero__image"
        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?fm=webp&fit=crop&w=1200&q=78"
        alt="Ноутбук на рабочем столе"
        width="1200"
        height="800"
        fetchpriority="high"
      >
    </section>

    <section class="catalog-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Подборка</p>
          <h2>Популярные устройства</h2>
        </div>
        <span v-if="items">{{ items.length }} позиций</span>
      </div>

      <p v-if="pending" class="catalog-message">Загружаем каталог…</p>
      <p v-else-if="error" class="catalog-message catalog-message--error">
        Не удалось загрузить каталог. Проверьте настройки подключения к базе данных.
      </p>
      <div v-else class="catalog-grid">
        <article v-for="item in items" :key="item.id" class="catalog-card">
          <button type="button" class="catalog-card__link" @click="openDetail(item.id)">
            <img
              :src="`${item.image_url}?fm=webp&fit=crop&w=480&q=72`"
              :srcset="`${item.image_url}?fm=webp&fit=crop&w=480&q=72 480w, ${item.image_url}?fm=webp&fit=crop&w=960&q=78 960w`"
              sizes="(max-width: 480px) calc(100vw - 28px), (max-width: 760px) calc(50vw - 31px), (max-width: 1168px) calc((100vw - 88px) / 3), 344px"
              :alt="item.title"
              width="960"
              height="640"
              loading="lazy"
              decoding="async"
            >
            <div class="catalog-card__body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <span>Подробнее <span aria-hidden="true">→</span></span>
            </div>
          </button>
        </article>
      </div>
    </section>

    <LazyCatalogDetail
      v-if="selectedItemId !== null"
      :item-id="selectedItemId"
      @close="selectedItemId = null"
    />

    <section class="media-section">
      <div>
        <p class="eyebrow">Медиа</p>
        <h2>Демонстрационное видео</h2>
        <p>Видео загружается только после нажатия кнопки воспроизведения.</p>
      </div>
      <video
        controls
        preload="none"
        poster="https://images.unsplash.com/photo-1519389950473-47ba0277781c?fm=webp&fit=crop&w=960&q=75"
        width="960"
        height="540"
        playsinline
      >
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm" type="video/webm">
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
        Ваш браузер не поддерживает воспроизведение видео.
      </video>
    </section>
  </main>
</template>

<style>
.catalog-page { font-family: 'Inter', Arial, sans-serif; max-width: 1120px; margin: 34px auto 80px; padding: 0 24px; color: #172033; }
.catalog-hero { display: grid; grid-template-columns: .9fr 1.1fr; align-items: center; gap: 36px; background: #fff; border-radius: 22px; overflow: hidden; }
.catalog-hero__copy { padding: 42px; }
.catalog-hero h1 { margin: 10px 0 14px; font-size: clamp(2.2rem, 5vw, 4rem); line-height: 1.04; letter-spacing: -.045em; }
.catalog-hero__copy p:last-child { color: #647084; font-size: 1.05rem; line-height: 1.7; }
.catalog-hero__image { display: block; width: 100%; height: 100%; min-height: 320px; object-fit: cover; }
.eyebrow { margin: 0; color: #008b65; text-transform: uppercase; letter-spacing: .12em; font-size: .72rem; font-weight: 800; }
.catalog-section { margin-top: 56px; }
.section-heading { display: flex; justify-content: space-between; align-items: end; margin-bottom: 22px; }
.section-heading h2, .media-section h2 { margin: 7px 0 0; font-size: clamp(1.6rem, 3vw, 2.2rem); letter-spacing: -.03em; }
.section-heading > span { color: #69758a; font-size: .9rem; }
.catalog-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.catalog-card { min-width: 0; overflow: hidden; border-radius: 16px; background: #fff; transition: transform .18s ease, box-shadow .18s ease; }
.catalog-card:hover { transform: translateY(-3px); box-shadow: 0 14px 32px #1a2a4514; }
.catalog-card__link { display: block; width: 100%; padding: 0; border: 0; background: transparent; color: inherit; text-align: left; font: inherit; cursor: pointer; }
.catalog-card img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; background: #e8edf2; }
.catalog-card__body { padding: 18px; }
.catalog-card h3 { margin: 0 0 8px; font-size: 1.1rem; }
.catalog-card p { min-height: 54px; margin: 0 0 14px; color: #68758a; font-size: .9rem; line-height: 1.5; }
.catalog-card__body > span { color: #008b65; font-size: .88rem; font-weight: 700; }
.catalog-message { padding: 24px; background: white; border-radius: 12px; }
.catalog-message--error { color: #a22; }
.media-section { display: grid; grid-template-columns: .7fr 1.3fr; align-items: center; gap: 32px; margin-top: 64px; padding: 28px; border-radius: 20px; background: #e9f2ef; }
.media-section p:last-child { color: #647084; line-height: 1.6; }
.media-section video { display: block; width: 100%; height: auto; border-radius: 14px; background: #172033; }
@media (max-width: 760px) {
  .catalog-hero { grid-template-columns: 1fr; gap: 0; }
  .catalog-hero__copy { padding: 28px; }
  .catalog-hero__image { min-height: 220px; max-height: 300px; }
  .catalog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .media-section { grid-template-columns: 1fr; padding: 20px; }
}
@media (max-width: 480px) {
  .catalog-page { margin-top: 18px; padding: 0 14px; }
  .catalog-grid { grid-template-columns: 1fr; }
  .catalog-card p { min-height: 0; }
  .section-heading { align-items: start; gap: 12px; }
}
</style>
