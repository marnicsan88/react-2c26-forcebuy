import botonStyle from "./Boton.module.css"
import contadorStyle from "./Contador.module.css"

const Contador = ({cantidad, agregar, remover, stock}) => {
    return(
        <div className={contadorStyle.container}>
            <button className={`${botonStyle.btn} ${botonStyle.rojo} ${contadorStyle.remover}`} onClick={remover}> - </button>
            <input className={contadorStyle.inputCantidad} disabled type="text" maxLength={3} value={cantidad}/>
            <button disabled={cantidad >= stock } className={`${botonStyle.btn} ${botonStyle.verde} ${contadorStyle.agregar}`} onClick={agregar}> + </button>
        </div>
    )
}    

export default Contador;