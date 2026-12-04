import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'
import DetalleProducto from './DetalleProducto'
import style from '../ListContainer.module.css'
import styleDetail from './DetalleProductoContainer.module.css'
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import {Link} from "react-router-dom"
import Boton from "../cta/Boton"

const DetalleProductoContainer = () => {
    const {id} = useParams();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    /*useEffect( () => {
        fetch(`/data/productos.json`)
            .then( response => {
                if( !response.ok )
                    throw new Error("Error cargando el detalle del producto solicitado")
                return response.json()})
            .then(data => {
                const productoEncontrado = data.find(p => p.id === parseInt(id));
                return productoEncontrado;
            })
            .then(producto => setProducto(producto))
            .catch(error => setError(error.message))
            .finally(() => setCargando(false))
    }, [id] )*/

    useEffect(() => {
        const producto = doc(db,"productos",id)
        getDoc(producto).then((resp) => {
            if (resp.exists()) {
                setProducto({ ...resp.data(), id: resp.id });
            } else {
                console.log("No se encontró el producto");
            }
        })
        .catch(error => setError(error.message)) 
        .finally(
            () => setCargando(false)
        )
    }, [id]);

     return(
            
            <div className={styleDetail.container}>
                <Boton to="/productos">
                    Volver a Productos
                </Boton>
                {
                    cargando 
                    ? ( <div className={style.loaderContainer}>
                            <div className={style.spinner}></div>
                            <span> Cargando... </span>
                        </div>)
                    : error ? <p>Error: {error}</p> 
                    : <DetalleProducto {...producto} />
                }
            </div>
    )
}

export default DetalleProductoContainer;