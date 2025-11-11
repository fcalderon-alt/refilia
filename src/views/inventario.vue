<template>
  <div class="layout">
    <!-- Header -->
    <header class="header">
      <img src="" alt="Logo" class="logo" />
      <div class="accionesPrincipales">
        <button
          class="button botonAccionesPrincipales button-icon"
          @click="this.$router.push('/registroVentas')"
        >
          <span>
            <img src="" alt="Icono" class="button-svg" />
          </span>
        </button>
        <button class="button botonAccionesPrincipales button-icon" @click="cerrarSesion()">
          <img src="" alt="Icono" class="button-svg" />
        </button>
      </div>
    </header>

    <div class="contenedorinventario">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="barra-busqueda-container">
          <input type="text" v-model="busqueda" placeholder="Buscar..." class="barra-busqueda" />
          <img src="" alt="Buscar" class="icono-busqueda" />
        </div>

        <div class="filtros">
          <h4>Filtrar por:</h4>

          <div>
            <h5>Categorías</h5>
            <label class="opcionesFiltros" v-for="categoria in categoriasPosibles" :key="categoria">
              <input type="checkbox" v-model="filtroCategorias" :value="categoria" />
              {{ categoria }}
            </label>
          </div>

          <div>
            <h5>Unidades</h5>
            <label class="opcionesFiltros" v-for="unidad in unidadesPosibles" :key="unidad">
              <input type="checkbox" v-model="filtroUnidades" :value="unidad" />
              {{ unidad }}
            </label>
          </div>

          <div>
            <h5>Estado de Alerta</h5>
            <label class="opcionesFiltros">
              <input type="checkbox" v-model="filtroAlerta" />
              Solo productos en alerta
            </label>
          </div>
        </div>
      </aside>

      <!-- Inventario -->
      <main class="main">
        <div class="contenedortabla">
          <div class="inventario-header">
            <h1>Inventario</h1>
            <div
              class="contador-alerta"
              v-if="cantidadProductosEnAlerta > 0"
              @click="filtrarPorAlerta"
            >
              <img src="" alt="Alerta" class="icono-alerta" />
              <span>{{ cantidadProductosEnAlerta }} productos están por agotarse</span>
            </div>

            <button class="button button-secondary button-icon" @click="abrirCerrarModal()">
              <span>
                <img src="" alt="Icono" class="button-svg" />
              </span>
              Nuevo producto
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Categoría</th>
                <th>Producto</th>
                <th>Cantidad Mínima</th>
                <th>Cantidad Actual</th>
                <th v-if="alertarCantidadMinima"></th>
                <th>Unidad</th>
                <th>Precio</th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(producto, index) in productosFiltrados"
                :key="index"
                :class="{ 'fila-alerta': producto.cantidadActual <= producto.cantidadMinima }"
              >
                <td>{{ producto.codigo }}</td>
                <td v-if="producto.editando">
                  <select v-model="producto.categoria">
                    <option value="Cereales">Cereales</option>
                    <option value="Legumbres">Legumbres</option>
                    <option value="Frutos Secos">Frutos Secos</option>
                    <option value="Frutas Deshidratadas">Frutas Deshidratadas</option>
                    <option value="Semillas">Semillas</option>
                    <option value="Especias">Especias</option>
                    <option value="Harinas">Harinas</option>
                    <option value="Azúcares y endulzantes">Azúcares y endulzantes</option>
                    <option value="Tés e infusiones">Tés e infusiones</option>
                    <option value="Cuidado personal">Cuidado personal</option>
                    <option value="Limpieza">Limpieza</option>
                  </select>
                </td>
                <td v-else>{{ producto.categoria }}</td>

                <td v-if="producto.editando">
                  <input type="text" v-model="producto.nombre" />
                </td>
                <td v-else>{{ producto.nombre }}</td>

                <td v-if="producto.editando">
                  <input type="number" v-model.number="producto.cantidadMinima" />
                </td>
                <td v-else>{{ producto.cantidadMinima }}</td>

                <td v-if="producto.editando">
                  <input
                    type="number"
                    v-model.number="producto.cantidadActual"
                    @input="validarCantidad(producto.cantidadActual, producto.cantidadMinima)"
                  />
                </td>
                <td v-if="!producto.editando">
                  <span>{{ producto.cantidadActual }}</span>
                </td>
                <td v-if="producto.cantidadActual <= producto.cantidadMinima">
                  <div class="cantidad-con-alerta">
                    <img src="" alt="Alerta" class="alerta-icon" />
                  </div>
                </td>

                <td v-if="producto.editando">
                  <select v-model="producto.unidad">
                    <option value="gramos">gramos</option>
                    <option value="kilogramos">kilogramos</option>
                    <option value="litros">litros</option>
                    <option value="unidades">unidades</option>
                  </select>
                </td>
                <td v-else>{{ producto.unidad }}</td>
                <td v-if="producto.editando">
                  <input type="number" v-model.number="producto.precio" />
                </td>
                <td v-else>{{ producto.precio }}</td>
                <td>
                  <div class="acciones">
                    <button
                      class="button button-tertiary button-only-icon"
                      @click="editarProducto(producto)"
                    >
                      <img v-if="producto.editando" src="" alt="Guardar" class="button-svg" />
                      <img v-else src="" alt="Editar" class="button-svg" />
                    </button>

                    <button
                      class="button button-tertiary button-only-icon"
                      @click="eliminarProducto(index)"
                    >
                      <img src="" alt="Eliminar" class="button-svg" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="productosFiltrados.length === 0">
                <td colspan="7" class="mensaje-vacio">No hay productos para mostrar.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Agregar producto -->
        <div v-if="mostrarModal" class="modal">
          <div class="modal-content">
            <button class="modal-close" @click="abrirCerrarModal()">
              <span>
                <img src="" alt="Icono" class="button-svg" />
              </span>
            </button>

            <h2>Nuevo producto</h2>
            <br />

            <form class="modal-form" @submit.prevent="agregarProducto">
              <label>Código</label>
              <input placeholder="CAT-001" v-model="nuevoProducto.codigo" type="text" required />

              <label>Categoría</label>
              <select v-model="nuevoProducto.categoria" required>
                <option value="" disabled selected>Selecciona una categoría</option>
                <option value="Cereales">Cereales</option>
                <option value="Legumbres">Legumbres</option>
                <option value="Frutos Secos">Frutos Secos</option>
                <option value="Frutas Deshidratadas">Frutas Deshidratadas</option>
                <option value="Semillas">Semillas</option>
                <option value="Especias">Especias</option>
                <option value="Harinas">Harinas</option>
                <option value="Azúcares y endulzantes">Azúcares y endulzantes</option>
                <option value="Tés e infusiones">Tés e infusiones</option>
                <option value="Cuidado personal">Cuidado personal</option>
                <option value="Limpieza">Limpieza</option>
              </select>

              <label>Producto</label>
              <input
                placeholder="Nombre del producto"
                v-model="nuevoProducto.nombre"
                type="text"
                required
              />

              <label>Cantidad Mínima</label>
              <input
                placeholder="Mínimo para alerta de reabastecimiento"
                v-model="nuevoProducto.cantidadMinima"
                type="number"
                required
              />

              <label>Cantidad Actual</label>
              <input
                placeholder="Actualmente en inventario"
                v-model="nuevoProducto.cantidadActual"
                type="number"
                required
                @input="
                  validarCantidadAgregar(nuevoProducto.cantidadActual, nuevoProducto.cantidadMinima)
                "
              />
              <p style="color: red; font-size: 8px" v-if="errorMensaje != ''">
                {{ errorMensaje }}
              </p>

              <label>Unidad</label>
              <select v-model="nuevoProducto.unidad" required>
                <option value="" disabled selected>Selecciona una unidad de medida</option>
                <option value="gramos">gramos</option>
                <option value="kilogramos">kilogramos</option>
                <option value="litros">litros</option>
                <option value="unidades">unidades</option>
              </select>

              <label>Precio por unidad</label>
              <input
                placeholder="Precio por unidad mínima"
                v-model="nuevoProducto.precio"
                type="number"
                required
              />

              <button type="submit" class="button button-primary button-icon">
                <span>
                  <img src="" alt="Icono" class="button-svg" />
                </span>
                Guardar
              </button>

              <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
            </form>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      mostrarModal: false,
      errorMensaje: '',
      busqueda: '',
      filtroCategorias: [],
      filtroUnidades: [],
      filtroAlerta: false,
      productosPorPagina: 10,
      paginaActual: 1,
      nuevoProducto: {
        codigo: '',
        categoria: '',
        nombre: '',
        cantidadMinima: '',
        cantidadActual: '',
        unidad: '',
        precio: '',
        editando: false,
      },
      alertarCantidadMinima: false,

      categoriasPosibles: [
        'Cereales',
        'Legumbres',
        'Frutos Secos',
        'Frutas Deshidratadas',
        'Semillas',
        'Especias',
        'Harinas',
        'Azúcares y endulzantes',
        'Tés e infusiones',
        'Cuidado personal',
        'Limpieza',
      ],

      unidadesPosibles: ['gramos', 'kilogramos', 'litros', 'unidades'],

      productos: [
        {
          codigo: 'CER-001',
          categoria: 'Cereales',
          nombre: 'Avena en hojuelas',
          cantidadMinima: 85,
          cantidadActual: 200,
          unidad: 'g',
          precio: '500',
          editando: false,
        },
        {
          codigo: 'LEG-003',
          categoria: 'Legumbres',
          nombre: 'Lentejas rojas',
          cantidadMinima: 200,
          cantidadActual: 1000,
          unidad: 'gramos',
          precio: '500',
          editando: false,
        },
        {
          codigo: 'FRS-002',
          categoria: 'Frutos Secos',
          nombre: 'Nueces mixtas',
          cantidadMinima: 150,
          cantidadActual: 300,
          unidad: 'gramos',
          precio: '1200',
          editando: false,
        },
        {
          codigo: 'ESP-002',
          categoria: 'Especias',
          nombre: 'Orégano seco',
          cantidadMinima: 50,
          cantidadActual: 120,
          unidad: 'gramos',
          precio: '400',
          editando: false,
        },
        {
          codigo: 'HAR-003',
          categoria: 'Harinas',
          nombre: 'Harina de coco',
          cantidadMinima: 100,
          cantidadActual: 250,
          unidad: 'gramos',
          precio: '850',
          editando: false,
        },
        {
          codigo: 'AZU-001',
          categoria: 'Azúcares y endulzantes',
          nombre: 'Azúcar de coco',
          cantidadMinima: 300,
          cantidadActual: 600,
          unidad: 'gramos',
          precio: '1500',
          editando: false,
        },
        {
          codigo: 'TEI-001',
          categoria: 'Tés e infusiones',
          nombre: 'Té verde en hojas',
          cantidadMinima: 80,
          cantidadActual: 180,
          unidad: 'gramos',
          precio: '900',
          editando: false,
        },
        {
          codigo: 'LIM-001',
          categoria: 'Limpieza',
          nombre: 'Bicarbonato de sodio',
          cantidadMinima: 500,
          cantidadActual: 1500,
          unidad: 'gramos',
          precio: '250',
          editando: false,
        },
        {
          codigo: 'CUI-001',
          categoria: 'Cuidado personal',
          nombre: 'Arcilla verde en polvo',
          cantidadMinima: 100,
          cantidadActual: 400,
          unidad: 'gramos',
          precio: '2000',
          editando: false,
        },
        {
          codigo: 'SEM-002',
          categoria: 'Semillas',
          nombre: 'Semillas de lino',
          cantidadMinima: 200,
          cantidadActual: 500,
          unidad: 'gramos',
          precio: '600',
          editando: false,
        },
        {
          codigo: 'FRT-001',
          categoria: 'Frutas Deshidratadas',
          nombre: 'Mango deshidratado sin azúcar',
          cantidadMinima: 250,
          cantidadActual: 350,
          unidad: 'gramos',
          precio: '1700',
          editando: false,
        },
        {
          codigo: 'LEG-004',
          categoria: 'Legumbres',
          nombre: 'Garbanzos',
          cantidadMinima: 300,
          cantidadActual: 900,
          unidad: 'gramos',
          precio: '500',
          editando: false,
        },
      ],
    }
  },
  methods: {
    agregarProducto() {
      const cantidadMin = Number(this.nuevoProducto.cantidadMinima)
      const cantidadAct = Number(this.nuevoProducto.cantidadActual)
      this.errorMensaje = ''
      this.alertarCantidadMinima = false

      if (cantidadAct <= cantidadMin) {
        this.alertarCantidadMinima = true
        this.errorMensaje = 'La cantidad actual no puede ser menor que la cantidad mínima.'
        return
      }

      this.productos.push({ ...this.nuevoProducto })
      localStorage.setItem('productos', JSON.stringify(this.productos))
      this.nuevoProducto = {
        codigo: '',
        categoria: '',
        nombre: '',
        cantidadMinima: '',
        cantidadActual: '',
        unidad: '',
      }
      this.errorMensaje = ''
      this.mostrarModal = false
    },

    editarProducto(producto) {
      producto.editando = !producto.editando
    },

    eliminarProducto(index) {
      this.productos.splice(index, 1)
    },

    filtrarPorAlerta() {
      this.filtroAlerta = !this.filtroAlerta
    },

    cerrarSesion() {
      this.$router.push('/')
    },
    validarCantidad(pCantidadActual, pCantidadMinima) {
      this.alertarCantidadMinima = pCantidadActual <= pCantidadMinima ? true : false
    },
    validarCantidadAgregar(pCantidadActual, pCantidadMinima) {
      this.errorMensaje =
        pCantidadActual <= pCantidadMinima
          ? 'La cantidad actual no puede ser menor que la cantidad mínima.'
          : ''
    },
    abrirCerrarModal() {
      this.mostrarModal = !this.mostrarModal
      this.alertarCantidadMinima = false
    },
    getProductos() {
      const localProducts = JSON.parse(localStorage.getItem('productos')) || []
      localProducts.forEach((element) => {
        this.productos.push({
          codigo: element.codigo,
          nombre: element.nombre,
          precio: element.precio,
          unidad: element.unidad,
          cantidadMinima: element.cantidadMinima,
          cantidadActual: element.cantidadActual,
          categoria: element.categoria,
        })
      })
    },

    validarLogin() {
      if (localStorage.getItem('userName') == '' || localStorage.getItem('userName') == null) {
        this.$router.push('/')
      }
    },
  },
  computed: {
    productosFiltrados() {
      return this.productos.filter((producto) => {
        const coincideBusqueda = producto.nombre.toLowerCase().includes(this.busqueda.toLowerCase())

        const coincideCategoria =
          this.filtroCategorias.length === 0 || this.filtroCategorias.includes(producto.categoria)

        const coincideUnidad =
          this.filtroUnidades.length === 0 || this.filtroUnidades.includes(producto.unidad)

        const coincideAlerta =
          !this.filtroAlerta || producto.cantidadActual <= producto.cantidadMinima

        return coincideBusqueda && coincideCategoria && coincideUnidad && coincideAlerta
      })
    },
    cantidadProductosEnAlerta() {
      return this.productosFiltrados.filter(
        (producto) => producto.cantidadActual <= producto.cantidadMinima
      ).length
    },
  },
  mounted() {
    this.validarLogin()
    this.getProductos()
  },
}
</script>