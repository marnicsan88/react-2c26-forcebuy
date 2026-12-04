import styles from "./PanelItem.module.css"
import Boton from "../cta/Boton.jsx"
import ItemProducto from '../item/ItemProducto.jsx'
import ItemCupon from '../item/ItemCupon.jsx'

const PanelItem = ({tipoItem,item, eliminar, editar}) => {
    const capitalize = (texto) => {
        return texto.charAt(0).toUpperCase() + texto.slice(1);    
    }

    /*return (
        <div className={styles.cardH}>
            <div className={styles.itemContainer}>
                {
                    tipoItem === "productos"
                    ? <ItemProducto {...item} />
                    : <ItemCupon {...item} />
                }
            </div>
            <div className={styles.botonera}>
                <Boton color="azul" accion=""> Editar </Boton>
                <Boton color="rojo" accion=""> Eliminar </Boton>
            </div>
        </div>
    );*/
    return (
        <div className={styles.cardH}>
            <div className={styles.itemContainer}>
                {
                    tipoItem === "productos"
                    ? <ItemProducto {...item} />
                    : <ItemCupon {...item} />
                }
            </div>
            <div className={styles.botonera}>
                {
                    tipoItem === "productos" && (<Boton color="azul" accion={editar}> Editar </Boton>)
                }
                <Boton color="rojo" accion={eliminar}> Eliminar </Boton>
            </div>
        </div>
    );
}

export default PanelItem