<template>
  <header class="header">
    <img src="" alt="Logo" class="logo" @click="push" />
    <div class="accionesPrincipales">
      <button
        class="button botonAccionesPrincipales button-icon"
        @click="this.$router.push('/inventario')"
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

  <main class="main">
    <div class="tabs-container">
      <div class="tabs">
        <button
          class="tab-button"
          :class="{ active: tabActiva === 'registrarVenta' }"
          @click="tabActiva = 'registrarVenta'"
        >
          <img src="" alt="Icono registrar" class="button-svg" />
          Registrar una venta
        </button>
        <button
          class="tab-button"
          :class="{ active: tabActiva === 'historial' }"
          @click="tabActiva = 'historial'"
        >
          <img src="" alt="Icono registrar" class="button-svg" />
          Historial de ventas
        </button>
      </div>

      <div class="tab-content">
        <!-- Registrar Venta -->
        <div v-if="tabActiva === 'registrarVenta'">
          <h1>Nueva venta</h1>
          <br />
          <div class="form-group">
            <label for="producto">Elegir producto</label>
            <div class="input-container">
              <input
                type="text"
                id="producto"
                v-model="busquedaProducto"
                @input="filtrarProductos"
                placeholder="Escribe el nombre o código del producto"
                class="input"
              />
              <button
                class="button button-primary button-only-icon"
                @click="aceptarProducto"
                :disabled="!productoSeleccionado"
              >
                <img src="" alt="Icono" class="button-svg" />
              </button>
            </div>
            <ul v-if="productosFiltrados.length > 0" class="lista-productos">
              <li
                v-for="producto in productosFiltrados"
                :key="producto.codigo"
                @click="seleccionarProducto(producto)"
              >
                {{ producto.codigo }} - {{ producto.nombre }}
              </li>
            </ul>
          </div>

          <div v-if="mostrarFormulario" class="formulario-horizontal">
            <div class="campo">
              <label>Precio Unitario</label>
              <input type="number" :value="productoSeleccionado.precio" readonly />
            </div>

            <div class="campo">
              <label>Cantidad</label>
              <div class="cantidad-container">
                <input type="number" v-model.number="cantidad" @input="calcularPrecioTotal" />
                <span class="unidad-medida">{{ productoSeleccionado.unidad }}</span>
              </div>
            </div>

            <div class="campo">
              <label>Precio Total</label>
              <input type="number" :value="precioTotal" readonly />
            </div>
          </div>

          <div v-if="mostrarFormulario" class="formulario-boton">
            <button class="button button-primary button-icon" @click="guardarProducto">
              <img src="" alt="Icono agregar" class="button-svg" />
              Agregar producto
            </button>
          </div>

          <div v-if="productosVenta.length > 0" class="ventas-container">
            <h2>Productos en esta Venta</h2>
            <table class="ventas-tabla">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Unidad</th>
                  <th>Precio Unitario</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(venta, index) in productosVenta" :key="index">
                  <td>{{ venta.codigo }}</td>
                  <td>{{ venta.nombre }}</td>
                  <td>{{ venta.cantidad }}</td>
                  <td>{{ venta.unidad }}</td>
                  <td>{{ venta.precio }}</td>
                  <td>{{ (venta.cantidad * venta.precio).toFixed(2) }}</td>
                  <td>
                    <button
                      class="button button-tertiary button-only-icon"
                      @click="eliminarProducto(index)"
                    >
                      <img src="" alt="Eliminar" class="button-svg" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <h3>Total de la Venta: {{ totalVenta.toFixed(2) }}</h3>
            <button class="button button-primary button-icon" @click="registrarVenta">
              <img src="" alt="Icono registrar" class="button-svg" />
              Registrar venta
            </button>
          </div>
        </div>

        <!-- Historial de Ventas -->
        <div v-if="tabActiva === 'historial'">
          <h1>Historial de Ventas</h1>
          <br />
          <table class="historial-tabla">
            <thead>
              <tr>
                <th>Consecutivo</th>
                <th>Productos</th>
                <th>Cantidad</th>
                <th>Precio por Producto</th>
                <th>Total de Venta</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(venta, index) in historialVentas" :key="index">
                <tr v-for="(producto, pIndex) in venta.productos" :key="producto.codigo">
                  <td v-if="pIndex === 0" :rowspan="venta.productos.length">
                    {{ (index + 1).toString().padStart(3, '0') }}
                  </td>
                  <td>{{ producto.nombre }}</td>
                  <td>{{ producto.cantidad }}</td>
                  <td>{{ producto.precio }}</td>
                  <td v-if="pIndex === 0" :rowspan="venta.productos.length">
                    {{ venta.total.toFixed(2) }}
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      tabActiva: 'registrarVenta',
      busquedaProducto: '',
      productos: [],
      productosFiltrados: [],
      productoSeleccionado: null,
      mostrarFormulario: false,
      cantidad: '',
      precioTotal: 0,
      productosVenta: [],
      historialVentas: [],
    }
  },
  computed: {
    totalVenta() {
      return this.productosVenta.reduce(
        (total, producto) => total + producto.cantidad * producto.precio,
        0
      )
    },
  },
  methods: {
    filtrarProductos() {
      if (this.busquedaProducto == '') {
        this.productosFiltrados = []
        return
      }
      this.productosFiltrados = this.productos.filter((producto) =>
        `${producto.codigo} ${producto.nombre}`
          .toLowerCase()
          .includes(this.busquedaProducto.toLowerCase())
      )
    },
    seleccionarProducto(producto) {
      this.busquedaProducto = `${producto.codigo} - ${producto.nombre}`
      this.productoSeleccionado = producto
      this.productosFiltrados = []
    },
    aceptarProducto() {
      this.mostrarFormulario = true
      this.precioTotal = 0
    },
    calcularPrecioTotal() {
      this.precioTotal = this.cantidad * this.productoSeleccionado.precio
    },
    guardarProducto() {
      this.productosVenta.push({
        ...this.productoSeleccionado,
        cantidad: this.cantidad,
        total: this.precioTotal,
      })
      this.mostrarFormulario = false
      this.cantidad = ''
      this.precioTotal = 0
      this.busquedaProducto = ''
    },
    eliminarProducto(index) {
      this.productosVenta.splice(index, 1)
    },
    registrarVenta() {
      if (this.productosVenta.length === 0) {
        alert('No hay productos en la venta.')
        return
      }

      this.historialVentas.push({
        productos: [...this.productosVenta],
        total: this.totalVenta,
      })

      this.productosVenta.forEach((element) => {
        const producto = this.productos.find((p) => p.codigo === element.codigo)
        if (producto) {
          producto.cantidadActual = producto.cantidadActual - element.cantidad
        }
      })
      localStorage.clear('productos')
      localStorage.setItem('productos', JSON.stringify(this.productos))

      this.productosVenta = []
      this.busquedaProducto = ''
    },
    getProductos() {
      const localProducts = JSON.parse(localStorage.getItem('productos')) || []
      localProducts.forEach((element) => {
        this.productos.push({
          codigo: element.codigo,
          nombre: element.nombre,
          precio: element.precio,
          unidad: element.unidad,
          categoria: element.categoria,
          cantidadMinima: element.cantidadMinima,
          cantidadActual: element.cantidadActual,
          editando: element.editando,
        })
      })
    },
  },
  mounted() {
    this.getProductos()
  },
}
</script>
