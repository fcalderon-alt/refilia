<script setup>
</script>

<template>
  <main>
    <div class="container">
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <p>Este es el formato de un párrafo.</p>
      <p class="caption">Esto es el formato un caption.</p>
      <a href="#">Este es un enlace de prueba</a>
      <hr />

      <h2>Botones</h2>
      <button class="button button-primary">Botón Primario</button>
      <button class="button button-secondary">Botón Secundario</button>
      <button class="button button-tertiary">Botón Terciario</button>

      <!-- botones con texto e ícono  -->
      <button class="button button-primary button-icon">
        <img src="" alt="Icono" class="button-svg" />
        Botón primario con ícono
      </button>
      <button class="button button-secondary button-icon">
        <img src="" alt="Icono" class="button-svg" />
        Botón secundario con ícono
      </button>
      <button class="button button-tertiary button-icon">
        <img src="..\src\components\icons\SVG\icon_home.svg" alt="Icono" class="button-svg" />
        Botón terciariocon ícono
      </button>

      <!-- botones solo ícono  -->
      <button class="button button-primary button-only-icon">
        <img src="" alt="Icono" class="button-svg" />
      </button>
      <button class="button button-secondary button-only-icon">
        <img src="" alt="Icono" class="button-svg" />
      </button>
      <button class="button button-tertiary button-only-icon">
        <img src="" alt="Icono" class="button-svg" />
      </button>
    </div>
  </main>
</template>
