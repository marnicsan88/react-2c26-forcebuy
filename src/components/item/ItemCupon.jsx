import styles from "./Item.module.css"

const ItemCupon = ({codigo, porcentaje}) => {

    return(
        <div className={styles.cuponContainer}>
            <div className={styles.porcentajeContainer}>
                <div className={`${styles.porcentaje} ${styles.lineHeight}`}>{porcentaje}%</div>
                <div className={styles.lineHeight}>OFF</div>
            </div>
            <div className={styles.codigoContainer}>
                <p className={styles.codigo}>{codigo}</p>
            </div>
        </div>
    )
}

export default ItemCupon;