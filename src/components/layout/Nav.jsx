import styles from "./Nav.module.css"
import { useCarrito } from "../../context/CartContext.jsx"
import { useAuth } from "../../context/AuthContext.jsx"
import { Link } from "react-router-dom"
import Boton from "../cta/Boton.jsx"

const Nav = () => {
    const { user, logout } = useAuth();
    const { getCartQuantity } = useCarrito();
    const totalItems = getCartQuantity()

    return (
        <div className={styles.nav}>
            <ul>
                <li>
                    <Link to="/">Inicio</Link>
                </li>
                <li>
                    <Link to="/productos">Productos</Link>
                </li>
                {
                    user ? (
                        <>
                            {user.rol === "admin" && (
                                <li>
                                    <Link to="/gestion">Gestion</Link>
                                </li>
                            )}
                        </>
                    ) : (
                        <li>
                            <Link to="/login">Login</Link>
                        </li>
                    )}
                <li>
                    <Link to="carrito" className={styles.cartLink}>
                        Carrito {console.log(totalItems)}
                        <span className={styles.cartQuantity}>({totalItems})</span>
                    </Link>
                </li>
            </ul>
            {
                user &&
                <div style={{ display: "flex", alignItems: "center", justifyContent: "end", gap: "0.5rem", boxSizing: "border-box", fontSize:"0.8rem" }}>
                    <span>¡Hola, {user.email}!</span>
                    <button onClick={logout}>Cerrar Sesión</button>
                </div>
            }
        </div>
    )
}

export default Nav