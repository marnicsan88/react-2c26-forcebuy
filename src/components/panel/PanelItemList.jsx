import PanelItem from "./PanelItem.jsx"
import styles from "./PanelItemList.module.css"

const PanelItemList = ({items, tipoItem, eliminar, editar}) => {
    const capitalize = (texto) => {
        return texto.charAt(0).toUpperCase() + texto.slice(1);    
    }

    return(
        <>
            {
                items.length > 0 
                ?  items.map((item) => (
                        <PanelItem key={item.id} tipoItem={tipoItem} item={item} eliminar={() => eliminar(item.id)} editar={() => editar(item)}/>
                    ))
                : <span className={styles.sinResultados}>No se encontraron {capitalize(tipoItem)}</span>
            }
        </>       
    )
}

export default PanelItemList