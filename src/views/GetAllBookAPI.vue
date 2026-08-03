<template>
  <div v-if="apiResponse" class="api-response">
    <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const apiResponse = ref(null)

const getAllBooks = async () => {
  try {
    const authorsUrl = new URL('../assets/json/authors.json', import.meta.url)
    const response = await fetch(authorsUrl)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const authors = await response.json()
    const books = authors.flatMap((author) =>
      author.famousWorks.map((book) => ({
        title: book.title,
        year: book.year,
        author: author.name
      }))
    )

    apiResponse.value = {
      success: true,
      data: books,
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    apiResponse.value = {
      success: false,
      error: error.message
    }
    console.error('Error loading books data:', error)
  }
}

onMounted(() => {
  getAllBooks()
})
</script>
