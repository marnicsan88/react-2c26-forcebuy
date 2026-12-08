import styles from "./Nav.module.css"
import { useCarrito } from "../../context/CartContext.jsx"
import { Link } from "react-router-dom"
import { useAuth } from "../../context/AuthContext.jsx"

const Nav = () => {
    const { getCartQuantity } = useCarrito();
    const totalItems = getCartQuantity()
    const { user } = useAuth();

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
        </div>
    )
}

export default Nav