import {  useEffect, useReducer } from 'react'
import Header from './Header'
import Pet from './Pet'

import './App.css'

import { cartReducer, initialState } from './reducers/cart-reducer'

function App() {
  


  /** 1. CONFIGURACIÓN INICIAL Y ESTADOS **/

  // Función para inicializar el carrito consultando el Local Storage




 
  /** 2. EFECTOS (Side Effects) **/



const [state, dispatch ] = useReducer(cartReducer, initialState)

  // Sincroniza el carrito con Local Storage cada vez que cambia
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart))
  }, [state.cart])




// 5 Importar UseReducer **/




  return (
    <>
      {/* Header con la gestión visual del carrito de mascotas */}
      <Header 
        cart={state.cart}
        dispatch ={dispatch}
      />
      
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestros productos Pet Shop</h2>

        <div className="row mt-5">
          {/* Renderizado de cada mascota */}
          {state.data.map((pet) => (
            <Pet 
              key={pet.id}
              mypet={pet}
              dispatch={dispatch}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            Pet Shops RD - Todos los derechos reservados
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
