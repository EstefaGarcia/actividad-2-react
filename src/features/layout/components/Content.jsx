import React from 'react'

export const Content = () => {
  return (
    <div className="container my-5">

      <h2 className="text-center mb-5 fw-bold">🛍️ Tienda Tech</h2>

      <div className="row">

        {/* PRODUCTOS */}
        <div className="col-lg-8">
          <h4 className="mb-4">Productos Destacados</h4>

          <div className="row">

            {/* PRODUCTO 1 */}
            <div className="col-md-6 mb-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body text-center">

                  <h5 className="card-title">iPhone 13</h5>
                  <p className="text-muted">128GB - Midnight</p>

                  <h4 className="text-success">$4.200.000</h4>

                  <span className="badge bg-success mb-3">
                    En Stock
                  </span>

                  <button className="btn btn-primary w-100">
                    Agregar al carrito
                  </button>

                </div>
              </div>
            </div>

            {/* PRODUCTO 2 */}
            <div className="col-md-6 mb-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body text-center">

                  <h5 className="card-title">Audífonos Sony</h5>
                  <p className="text-muted">Noise Cancelling</p>

                  <h4 className="text-success">$850.000</h4>

                  <span className="badge bg-warning text-dark mb-3">
                    Últimas unidades
                  </span>

                  <button className="btn btn-primary w-100">
                    Agregar al carrito
                  </button>

                </div>
              </div>
            </div>

            {/* PRODUCTO 3 */}
            <div className="col-md-6 mb-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body text-center">

                  <h5 className="card-title">Teclado Mecánico</h5>
                  <p className="text-muted">RGB Gamer</p>

                  <h4 className="text-success">$320.000</h4>

                  <span className="badge bg-success mb-3">
                    Disponible
                  </span>

                  <button className="btn btn-primary w-100">
                    Agregar al carrito
                  </button>

                </div>
              </div>
            </div>

            {/* PRODUCTO 4 */}
            <div className="col-md-6 mb-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body text-center">

                  <h5 className="card-title">Monitor Samsung</h5>
                  <p className="text-muted">27" Full HD</p>

                  <h4 className="text-success">$1.100.000</h4>

                  <span className="badge bg-info mb-3">
                    Nuevo
                  </span>

                  <button className="btn btn-primary w-100">
                    Agregar al carrito
                  </button>

                </div>
              </div>
            </div>

          </div>
        </div>

        {/* CARRITO */}
        <div className="col-lg-4">

          <div className="card shadow-lg border-0">
            <div className="card-body">

              <h5 className="mb-4">🛒 Carrito de Compras</h5>

              <ul className="list-group mb-3">

                <li className="list-group-item d-flex justify-content-between">
                  iPhone 13
                  <span>$4.200.000</span>
                </li>

                <li className="list-group-item d-flex justify-content-between">
                  Audífonos Sony
                  <span>$850.000</span>
                </li>

              </ul>

              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>$5.050.000</span>
              </div>

              <button className="btn btn-success w-100 mt-3">
                Finalizar compra
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  )
}