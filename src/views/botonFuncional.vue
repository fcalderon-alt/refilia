<template>
  <div>
    <button @click="mostrarMensaje" class="button button-secondary button-icon">
      <span>
        <img
          src=""
          alt="Icono"
          class="button-svg"
        />
      </span>
      Haz clic
    </button>
    <p v-if="mensajeVisible">Acabas de hacer clic</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const mensajeVisible = ref(false)

function mostrarMensaje() {
  mensajeVisible.value = true
}
</script>