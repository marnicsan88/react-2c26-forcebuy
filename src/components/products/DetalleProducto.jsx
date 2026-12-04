import style from "./DetalleProducto.module.css"
import {useCarrito} from "../../context/CartContext.jsx"
import Boton from "../cta/Boton.jsx"
import Contador from "../cta/Contador.jsx"

const DetalleProducto = ({id,nombre,descripcion,precio,stock,foto}) => {
    const {addToCart, removeFromCart, getItemQuantity} = useCarrito()
    const carrito = getItemQuantity(id);

    const producto = {
        id,
        nombre,
        descripcion,
        precio,
        stock,
        foto,
        cantidad: carrito
    }

    const agregarCarrito = () => {
        addToCart(producto);
    };

    const removerCarrito = () => {
        removeFromCart(producto);
    };

    return(
        <div className={style.detailContainer}>
            <div className={style.imgContainer}>
                <img src={foto} alt="foto producto" />
            </div>
            <div className={style.descriptionContainer}>
                <p className={style.nombre}>{nombre}</p>
                <div>
                    <p className={style.detalle}>DETALLE</p>
                    <p className={style.descripcion}>
                        {descripcion}
                    </p>
                </div>
                
                <p className={style.precio}>AR$
                    {precio && precio.toLocaleString("es-AR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </p>
                <div className={style.stock}>
                    <span>
                        {
                            carrito == 0 
                                ? <Boton color="azul" accion={agregarCarrito}> Agregar al Carrito </Boton>
                                : <Contador cantidad={carrito} stock={stock} agregar={agregarCarrito} remover={removerCarrito}/> 
                        }
                    </span> &nbsp;
                    <span>(Disponible: {stock})</span>
                </div>
            </div>
        </div>
    )
}

export default DetalleProducto;