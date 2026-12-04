import styles from "./Item.module.css"

const ItemProducto = ({nombre, categoria, precio, foto}) => {
    const capitalize = (texto) => {
        return texto.charAt(0).toUpperCase() + texto.slice(1);    
    }

    return(
        <>
            <div className={styles.imgContainer}>
                <img src={foto} alt={`Foto de ${nombre}`} fetchPriority="high" loading="eager"/>
            </div>
            <div className={styles.dataContainer}>
                <p>{nombre}</p>
                <p>Categoria: {capitalize(categoria)}</p>
                <p className={styles.precio}>
                    AR$ {precio.toLocaleString("es-AR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </p>
            </div>
        </>
    )
}

export default ItemProducto;