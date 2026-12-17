<script setup lang="ts">
type CatalogItem = {
  id: number
  title: string
  description: string
  image_url: string
}

const route = useRoute()
const { data: item, error } = await useFetch<CatalogItem>(() => `/api/catalog/${route.params.id}`)
const editedTitle = ref('')
const saving = ref(false)
const message = ref('')

watch(item, (value) => {
  if (value) editedTitle.value = value.title
}, { immediate: true })

useSeoMeta({ title: () => item.value?.title || 'Карточка каталога' })

async function saveTitle() {
  if (!editedTitle.value.trim()) return
  saving.value = true
  message.value = ''
  try {
    item.value = await $fetch<CatalogItem>(`/api/catalog/${route.params.id}`, {
      method: 'PATCH',
      body: { title: editedTitle.value },
    })
    message.value = 'Название сохранено в базе данных.'
  }
  catch {
    message.value = 'Не удалось сохранить. Проверьте подключение и права таблицы.'
  }
  finally {
    saving.value = false
  }
}
</script>

<template>
  <main class="detail-page">
    <NuxtLink to="/catalog" class="back-link">← Назад в каталог</NuxtLink>
    <p v-if="error || !item" class="detail-message">Запись не найдена или база данных не подключена.</p>
    <article v-else class="detail-card">
      <img :src="`${item.image_url}?fm=webp&fit=crop&w=1200&q=80`" :alt="item.title" width="1200" height="800" fetchpriority="high">
      <div class="detail-card__content">
        <p class="eyebrow">Карточка товара · №{{ item.id }}</p>
        <h1>{{ item.title }}</h1>
        <p>{{ item.description }}</p>
        <form class="edit-form" @submit.prevent="saveTitle">
          <label for="item-title">Изменить название записи</label>
          <input id="item-title" v-model="editedTitle" maxlength="120" required>
          <button type="submit" :disabled="saving">{{ saving ? 'Сохраняем…' : 'Сохранить изменения' }}</button>
          <span v-if="message" role="status">{{ message }}</span>
        </form>
      </div>
    </article>
  </main>
</template>

<style>
.detail-page { font-family: 'Inter', Arial, sans-serif; max-width: 900px; margin: 36px auto 80px; padding: 0 24px; color: #172033; }
.back-link { display: inline-block; margin-bottom: 20px; color: #008b65; font-weight: 700; }
.detail-card { overflow: hidden; border-radius: 20px; background: #fff; }
.detail-card > img { display: block; width: 100%; max-height: 480px; object-fit: cover; }
.detail-card__content { padding: 30px; }
.detail-card h1 { margin: 8px 0 12px; font-size: clamp(2rem, 5vw, 3rem); }
.detail-card__content > p:not(.eyebrow) { color: #647084; line-height: 1.7; }
.edit-form { display: grid; gap: 10px; max-width: 460px; margin-top: 30px; padding-top: 24px; border-top: 1px solid #e8edf2; }
.edit-form label { font-weight: 700; }
.edit-form input { padding: 12px 14px; border: 1px solid #cbd4df; border-radius: 9px; font: inherit; }
.edit-form button { padding: 12px 16px; border: 0; border-radius: 9px; background: #008b65; color: white; font: inherit; font-weight: 700; cursor: pointer; }
.edit-form button:disabled { opacity: .6; cursor: wait; }
.edit-form span { color: #008b65; font-size: .9rem; }
.detail-message { padding: 24px; border-radius: 12px; background: white; }
</style>
