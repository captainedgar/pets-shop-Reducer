import type { Mypets } from "./types/mypet"
import type { CartActions } from "./reducers/cart-reducer"
type PetProps = {
  mypet : Mypets
  dispatch: React.ActionDispatch<[CartActions]>
}

 function Pet({ mypet , dispatch } : PetProps) {

  


  
/*const [auth, setAuth]= useState(false)
   useEffect(()=>{
    if(auth){
     console.log('Autenticado')}
   },[auth])

   setTimeout(()=>{
    setAuth(true)
   }, 3000)

   setTimeout (()=>{})*/

  return (
   
    <>

            <div className="col-md-6 col-lg-4 my-4 row align-items-center" key={mypet.id}>
                <div className="col-4">
                    <img className="img-fluid" src={`/img/${mypet.image}.jpg`} alt="imagen petra" />
                </div>
                <div className="col-8">
                    <h3 className="text-black fs-4 fw-bold text-uppercase">{mypet.name}</h3>
                    <p>{mypet.description}</p>
                    <p className="fw-black text-primary fs-3">$ {mypet.price}</p>
                    <button 
                        type="button"
                        className="btn btn-dark w-100"
                        onClick={()=>dispatch({type: 'Add-to-cart', payload : { pet: mypet}})}
                    >Agregar al Carrito</button>
                </div>
          
            </div>

    </>
  )
}

export default Pet
