import {useCarrito} from "../context/CartContext.jsx"
import {Link} from "react-router-dom"
import styles from './Pages.module.css'
import cartStyles from './Cart.module.css'
import Boton from '../components/cta/Boton.jsx'
const Cart = () => {
    const { cart, clearCart, getCartTotal } = useCarrito();

    /*if () {
        return (
            <div >
                <h1>El carrito está vacío</h1>
                <p>Agregá productos para continuar la compra.</p>
                <Link to="/productos">
                    Ver Productos
                </Link>
            </div>
        );
    }*/

    return(
        <div className={styles.container}>
            <h1>Carrito de Compras</h1>
            {
                cart.length === 0 
                ? (
                    <>
                        <div className={cartStyles.sinResultados}>
                            <p>El carrito está vacío</p>
                            <p>Agregá productos para continuar la compra.</p>
                        </div>
                        <Boton to="/productos" color="azul">
                            Ver a Productos
                        </Boton>
                    </>
                )
                :
                    (<>
                        <div className={`${cartStyles.cartHeader} ${cartStyles.grillaCarrito}`}>
                            <p className={cartStyles.nombre}>Producto</p>
                            <p className={cartStyles.cantidad}>Cantidad</p>
                            <p className={cartStyles.precio}>Precio Unit.</p>
                            <p className={cartStyles.subtotal}>Subtotal</p>
                            {console.log(cart)}
                        </div>
                        {
                            
                            cart.map(item => (
                                <div key={item.id} className={`${cartStyles.cardH} ${cartStyles.grillaCarrito}`}>
                                    <h4 className={cartStyles.nombre}>{item.nombre}</h4>
                                    <p className={cartStyles.cantidad}>{item.cantidad}</p>
                                    <p className={cartStyles.precio}>
                                        AR$ {item.precio.toLocaleString("es-AR", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </p>
                                    <p className={cartStyles.subtotal}>
                                        AR$ {(item.precio * item.cantidad).toLocaleString("es-AR", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </p>
                                </div>
                            ))
                        }
                        <hr />
                        <div style={{display:"flex",justifyContent:"end"}}>
                            <h3>Total a pagar: 
                                AR$ {(getCartTotal()).toLocaleString("es-AR", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                            </h3>
                        </div>
                        
                        <div style={{display:"flex", justifyContent:"center",gap:"0.5rem",flexWrap:"wrap"}}>
                            <Boton accion={clearCart} color="rojo">Vaciar Carrito</Boton>
                            <Boton to="/" color="verde" accion={()=>alert("Gracias por comprar")}>
                                Finalizar Compra
                            </Boton>
                        </div>
                    </>)
                }
        </div>
    )
}

export default Cart