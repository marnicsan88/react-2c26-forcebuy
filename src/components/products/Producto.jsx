import Favorito from "../cta/Favorito.jsx"
import styles from "./Producto.module.css"
import {useState} from "react"
import {Link} from "react-router-dom"

const Producto = ({id,nombre,precio,foto}) => {
    const [favorito, setFavorito] = useState(false);

    const marcarFavorito = () => {
        setFavorito(!favorito)
    }

    return(
        <div className={styles.card}>
            <Favorito favorito={favorito} marcar={marcarFavorito} />
            <Link to={`/productos/${id}`}>
                <div className={styles.imgContainer}>
                    <img src={foto} alt={`Foto de ${nombre}`} fetchPriority="high" loading="eager"/>
                </div>
                <p>{nombre}</p>
                <p className={styles.precio}>
                    AR$ {precio.toLocaleString("es-AR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </p>
            </Link>
        </div>
    )
}

export default Producto;