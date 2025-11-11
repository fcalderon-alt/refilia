<template>
  <main>
    <div class="contenedor">
      <!-- login  -->
      <div class="login">
        <div class="login-content">
          <h2>{{ idiomaActual.mensaje }}</h2>
          <h3>Por favor inicie sesión</h3>
          <form @submit.prevent="handleLogin">
            <div>
              <label for="username">Usuario</label>
              <input
                type="text"
                id="username"
                v-model="username"
                required
                @keyup="mostrarMensaje()"
              />
            </div>
            <div>
              <label for="password">{{ idiomaActual.contraseña }}</label>
              <input
                type="password"
                id="password"
                v-model="password"
                required
                @keyup="mostrarMensaje()"
              />
            </div>
            <button class="button button-primary" type="submit">
              {{ idiomaActual.botonIngresar }}
            </button>
            <select v-model="idiomaSeleccionado" @change="cambiarIdioma(idiomaSeleccionado)">
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </form>
          <p>{{ mensaje }}</p>
          <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
        </div>
      </div>
      <!-- carrusel  -->
      <div class="contenedorcarrusel">
        <div class="carrusel">
          <img src="@\components\img\imagenCarrusel1.png" class="active" />
          <img src="@\components\img\imagenCarrusel2.png" />
          <img src="@\components\img\imagenCarrusel3.png" />
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.button {
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.button:hover {
  background-color: #006658;
  transform: scale(1.05);
}

.carrusel {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.carrusel img {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: auto;
  transition: opacity 1s ease;
}

.carrusel img.active {
  opacity: 1;
  animation: fadeIn 3s ease-in-out;
}

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: scale(2.02);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>

<script>
/* Carrusel izquierda */
document.addEventListener('DOMContentLoaded', function () {
  const images = document.querySelectorAll('.carrusel img')
  let currentIndex = 0

  function changeImage() {
    images[currentIndex].classList.remove('active')
    currentIndex = (currentIndex + 1) % images.length
    images[currentIndex].classList.add('active')
  }

  setInterval(changeImage, 3000)
})

/* log in */
export default {
  data() {
    return {
      username: '',
      userExists: false,
      possibleUser: ['admin', 'vendedor', 'fcalderon'],
      password: '',
      errorMessage: '',
      objetoLogin: {
        usuario: '',
        clave: '',
      },
      mensaje: '',
      idiomaActual: {},
      idiomas: {
        es: {
          botonIngresar: 'Ingresar',
          mensaje: 'Bienvenido de vuelta',
          contraseña: 'Contarseña',
        },
        en: {
          botonIngresar: 'Sign in',
          mensaje: 'Welcome back',
          contraseña: 'Password',
        },
      },
      idiomaSeleccionado: 'es',
    }
  },
  methods: {
    metodoString(palabra) {
      return palabra.split('').reverse().join('')
    },
    metodoArreglo() {
      return this.possibleUser.reverse()
    },
    metodoObjeto() {
      return (this.objetoLogin = {
        usuario: 'Prueba',
        clave: '1234567',
      })
    },

    handleLogin() {
      this.userExists = this.possibleUser.includes(this.username)
      if (this.userExists) {
        if (this.username === 'admin' && this.password === 'gatito') {
          this.$router.push('/inventario')
        } else if (this.username === 'vendedor' && this.password === 'gatito') {
          this.$router.push('/registroVentas')
        } else if (this.username === 'fcalderon' && this.password === '12345') {
          this.$router.push('/registroVentas')
        } else {
          this.errorMessage = 'Usuario o contraseña incorrectos, inténtelo de nuevo'
          return
        }
        //local/session storage
        localStorage.setItem('userName', this.username)
      } else {
        this.errorMessage = 'Usuario o contraseña incorrectos, inténtelo de nuevo'
      }
    },

    //Template literals
    mostrarMensaje() {
      this.mensaje = `Usted está haciendo login como ${this.username} con la contarseña ${this.password}`
    },

    //Promesa
    obtenerDatos() {
      return new Promise(() => {
        const exito = true
        setTimeout(() => {
          if (exito) {
            console.log('Datos cargados correctamente')
          } else {
            console.log('Error al cargar los datos')
          }
        }, 2000)
      })
    },

    cambiarIdioma(nuevoIdioma) {
      this.idiomaSeleccionado = nuevoIdioma
      this.idiomaActual = this.idiomas[nuevoIdioma]
    },
  },

  mounted() {
    this.obtenerDatos()
  },

  created() {
    this.idiomaActual = this.idiomas[this.idiomaSeleccionado]
  },
}
</script>
