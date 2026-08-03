<template>
  <main class="add-book-page">
    <div class="card add-book-card border-0 shadow-sm">
      <div class="card-body p-4 p-md-5">
        <h1 class="mb-2">Add Book</h1>
        <p class="text-secondary mb-4">Enter the details of the book you want to add.</p>

        <form @submit.prevent="addBook">
          <div class="mb-3">
            <label for="isbn" class="form-label">ISBN</label>
            <input
              id="isbn"
              v-model.number="isbn"
              class="form-control"
              type="number"
              placeholder="Enter ISBN"
              required
            />
          </div>
          <div class="mb-4">
            <label for="name" class="form-label">Book name</label>
            <input
              id="name"
              v-model="name"
              class="form-control"
              type="text"
              placeholder="Enter book name"
              required
            />
          </div>
          <button class="btn btn-primary w-100 py-2" type="submit">Add Book</button>
        </form>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { collection, addDoc } from 'firebase/firestore'
import db from '../Firebase/init.js'

const isbn = ref('')
const name = ref('')

const addBook = async () => {
  const isbnNumber = Number(isbn.value)

  if (Number.isNaN(isbnNumber)) {
    alert('ISBN must be a valid number')
    return
  }

  try {
    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber,
      name: name.value
    })

    isbn.value = ''
    name.value = ''
    alert('Book added successfully!')
  } catch (error) {
    console.error('Error adding book: ', error)
  }
}
</script>

<style scoped>
.add-book-page {
  display: flex;
  justify-content: center;
  padding: 3rem 1rem;
}

.add-book-card {
  width: 100%;
  max-width: 520px;
  border-radius: 1rem;
}

h1 {
  font-weight: 700;
  letter-spacing: -0.02em;
}

.form-label {
  font-weight: 600;
}

.form-control {
  min-height: 46px;
}
</style>
