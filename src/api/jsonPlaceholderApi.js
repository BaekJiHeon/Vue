import axios from 'axios'

const postsApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export function getPosts() {
  return postsApi.get('/posts', { params: { _limit: 5 } })
}

export function createPost(post) {
  return postsApi.post('/posts', post)
}

export function updatePost(id, post) {
  return postsApi.put(`/posts/${id}`, post)
}

export function deletePost(id) {
  return postsApi.delete(`/posts/${id}`)
}
