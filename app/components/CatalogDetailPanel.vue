<script setup lang="ts">
type CatalogItem = {
  id: number
  title: string
  description: string
  image_url: string
}

const props = defineProps<{ itemId: number }>()
const emit = defineEmits<{ close: [] }>()

const { data: item, pending, error } = await useFetch<CatalogItem>(() => `/api/catalog/${props.itemId}`)
const editedTitle = ref('')
const saving = ref(false)
const message = ref('')

watch(item, (value) => {
  if (value) editedTitle.value = value.title
}, { immediate: true })

async function saveTitle() {
  if (!editedTitle.value.trim()) return
  saving.value = true
  message.value = ''
  try {
    item.value = await $fetch<CatalogItem>(`/api/catalog/${props.itemId}`, {
      method: 'PATCH',
      body: { title: editedTitle.value },
    })
    message.value = 'Название сохранено в базе данных.'
  }
  catch {
    message.value = 'Не удалось сохранить изменения.'
  }
  finally {
    saving.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <div class="detail-overlay" role="presentation" @click.self="emit('close')">
      <section class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button class="detail-close" type="button" aria-label="Закрыть карточку" @click="emit('close')">×</button>
        <p v-if="pending" class="detail-state">Загружаем карточку…</p>
        <p v-else-if="error || !item" class="detail-state">Не удалось загрузить запись.</p>
        <template v-else>
          <img class="detail-image" :src="`${item.image_url}?fm=webp&fit=crop&w=1200&q=80`" :alt="item.title" width="1200" height="800">
          <div class="detail-content">
            <p class="eyebrow">Карточка товара · №{{ item.id }}</p>
            <h2 id="detail-title">{{ item.title }}</h2>
            <p>{{ item.description }}</p>
            <form class="edit-form" @submit.prevent="saveTitle">
              <label for="item-title">Изменить название записи</label>
              <input id="item-title" v-model="editedTitle" maxlength="120" required>
              <button type="submit" :disabled="saving">{{ saving ? 'Сохраняем…' : 'Сохранить изменения' }}</button>
              <span v-if="message" role="status">{{ message }}</span>
            </form>
          </div>
        </template>
      </section>
    </div>
  </Teleport>
</template>

<style>
.detail-overlay { position: fixed; z-index: 1000; inset: 0; display: grid; place-items: center; padding: 24px; background: #101827a8; }
.detail-dialog { position: relative; width: min(760px, 100%); max-height: min(90vh, 900px); overflow: auto; border-radius: 20px; background: #fff; color: #172033; font-family: 'Inter', Arial, sans-serif; }
.detail-close { position: absolute; z-index: 1; top: 12px; right: 12px; width: 40px; height: 40px; border: 0; border-radius: 50%; background: #fff; color: #172033; font-size: 28px; cursor: pointer; box-shadow: 0 2px 12px #0002; }
.detail-image { display: block; width: 100%; max-height: 360px; object-fit: cover; }
.detail-content { padding: 28px; }
.detail-content h2 { margin: 8px 0 12px; font-size: clamp(1.7rem, 4vw, 2.5rem); }
.detail-content > p:not(.eyebrow), .detail-state { color: #647084; line-height: 1.7; }
.detail-state { padding: 40px; }
.edit-form { display: grid; gap: 10px; max-width: 460px; margin-top: 26px; padding-top: 22px; border-top: 1px solid #e8edf2; }
.edit-form label { font-weight: 700; }
.edit-form input { padding: 12px 14px; border: 1px solid #cbd4df; border-radius: 9px; font: inherit; }
.edit-form button { padding: 12px 16px; border: 0; border-radius: 9px; background: #008b65; color: white; font: inherit; font-weight: 700; cursor: pointer; }
.edit-form button:disabled { opacity: .6; cursor: wait; }
.edit-form span { color: #008b65; font-size: .9rem; }
@media (max-width: 560px) { .detail-overlay { padding: 10px; } .detail-content { padding: 20px; } }
</style>
