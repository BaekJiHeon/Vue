<script setup>
import { onMounted, ref } from 'vue'
import { createPost, deletePost, getPosts, updatePost } from '@/api/jsonPlaceholderApi'

const items = ref([])
const textInput = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const practiceMessages = ['아 취업하고싶다', '인생은 버겁다', '하지만 할 수 있다', '아캔두아캔두']
const practiceTitles = ['인생이란무엇일까', '행복하고싶다', '진짜 할 수 있다', '위캔두 위캔두 !!!']

async function handleRead() {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const response = await getPosts()
    items.value = response.data.slice(0, practiceMessages.length).map((item, index) => ({
      ...item,
      title: practiceTitles[index],
      body: practiceMessages[index],
    }))
  } catch (error) {
    errorMessage.value = '목록을 가져오지 못했습니다.'
    console.error('GET 실패:', error)
  } finally {
    isLoading.value = false
  }
}

async function handleCreate() {
  const title = textInput.value.trim()
  if (!title) return

  try {
    const response = await createPost({ title, body: 'Axios로 등록한 글', userId: 1 })
    items.value.unshift(response.data)
    textInput.value = ''
  } catch (error) {
    errorMessage.value = '글을 등록하지 못했습니다.'
    console.error('POST 실패:', error)
  }
}

async function handleUpdate(item) {
  try {
    const response = await updatePost(item.id, {
      title: `${item.title} (수정)`,
      body: item.body,
      userId: item.userId,
    })
    const index = items.value.findIndex((post) => post.id === item.id)
    if (index !== -1) items.value[index] = response.data
  } catch (error) {
    errorMessage.value = '글을 수정하지 못했습니다.'
    console.error('PUT 실패:', error)
  }
}

async function handleDelete(id) {
  try {
    await deletePost(id)
    items.value = items.value.filter((item) => item.id !== id)
  } catch (error) {
    errorMessage.value = '글을 삭제하지 못했습니다.'
    console.error('DELETE 실패:', error)
  }
}

onMounted(handleRead)
</script>

<template>
  <main class="json-page">
    <p class="eyebrow">Axios · JSONPlaceholder</p>
    <h1>JSONPlaceholder CRUD</h1>
    <p class="intro">GET, POST, PUT, DELETE 요청을 버튼으로 확인합니다.</p>

    <section class="crud-panel">
      <div class="panel-heading">
        <h2>게시글 목록</h2>
        <button type="button" :disabled="isLoading" @click="handleRead">
          {{ isLoading ? '불러오는 중...' : '새로고침' }}
        </button>
      </div>
      <div class="create-row">
        <input v-model="textInput" type="text" placeholder="새 글 제목" @keyup.enter="handleCreate" />
        <button type="button" @click="handleCreate">POST 등록</button>
      </div>
    </section>

    <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>

    <ul class="post-list">
      <li v-for="item in items" :key="item.id">
        <div>
          <strong>{{ item.title }}</strong>
          <p>{{ item.body }}</p>
        </div>
        <div class="item-actions">
          <button type="button" @click="handleUpdate(item)">PUT 수정</button>
          <button type="button" class="delete-button" @click="handleDelete(item.id)">DELETE</button>
        </div>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.json-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 30px 24px;
}

.eyebrow {
  margin: 0 0 6px;
  color: #7c3aed;
  font-size: 0.85rem;
  font-weight: 700;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 8px;
}

.intro {
  color: #475569;
}

.crud-panel {
  margin-top: 22px;
  padding: 20px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
}

.panel-heading,
.create-row {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
}

.panel-heading h2 {
  margin-bottom: 0;
  font-size: 1.15rem;
}

.create-row {
  margin-top: 16px;
}

input,
button {
  padding: 9px 11px;
  font: inherit;
}

input {
  min-width: 0;
  flex: 1;
  border: 1px solid #94a3b8;
}

button {
  border: 1px solid #7c3aed;
  background: white;
  color: #6d28d9;
  font-weight: 700;
  cursor: pointer;
}

button:disabled {
  cursor: wait;
  opacity: 0.6;
}

.error-message {
  margin: 16px 0 0;
  padding: 12px;
  border-left: 4px solid #dc2626;
  background: #fef2f2;
  color: #991b1b;
}

.post-list {
  display: grid;
  gap: 10px;
  padding: 0;
  margin: 18px 0 0;
  list-style: none;
}

.post-list li {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid #e2e8f0;
  background: white;
}

.post-list strong {
  overflow-wrap: anywhere;
}

.post-list p {
  margin: 6px 0 0;
  color: #64748b;
}

.item-actions {
  display: flex;
  flex: 0 0 auto;
  gap: 6px;
}

.delete-button {
  border-color: #dc2626;
  color: #b91c1c;
}

@media (max-width: 650px) {
  .create-row,
  .post-list li {
    display: block;
  }

  .create-row button,
  .item-actions {
    width: 100%;
    margin-top: 8px;
  }

  .item-actions button {
    flex: 1;
  }
}
</style>
