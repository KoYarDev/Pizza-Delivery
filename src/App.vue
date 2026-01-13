<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import Modal from './components/Modal.vue';
import { ref } from 'vue';


const isOpen = ref(false) // реактивная переменная
</script>

<template>
  <div class="page-wrapper"> 
    <Header @toggleModal="isOpen = !isOpen" /> 
<!-- Изучи функцию и кнопку в header.vue -->
    <main class="main">
      <RouterView></RouterView>
    </main>

    <Modal :isOpen="isOpen" @toggleModal="isOpen = !isOpen" />
    <Footer />
  </div>


</template>

<style scoped></style>
