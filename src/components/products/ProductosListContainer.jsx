import {useState, useEffect} from 'react'
import ProductosList from "./ProductosList.jsx"
import { useSearch } from "../../context/SearchContext";
import style from '../ListContainer.module.css'
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config.js';
import Paginacion from '../paginacion/Paginacion.jsx'
import { usePaginacion } from '../../hooks/usePaginacion.jsx';

const ProductosListContainer = () => {
    
    const { busqueda } = useSearch();
    const [error, setError] = useState('')
    const {
        elementos: productos,
        paginaActual,
        totalPaginas,
        cargando,
        irAPagina, } = usePaginacion({
                        db,
                        nombreColeccion: "productos",
                        tamanoPagina: 3,
                        campoOrden: "nombre",
                        direccionOrden: "asc",
                    });

    /*useEffect(() => {
        const productosDB = collection(db,"productos")
        getDocs(productosDB).then((resp) => {
            setProductos(
                resp.docs.map((doc) => {
                    return{...doc.data(),id: doc.id}
                })
            );
        })
        .catch(error => setError(error.message)) 
        .finally(() => setCargando(false))
    }, []);*/

    if (cargando && productos.length === 0) {
        return ( <div className={style.loaderContainer} style={{padding:"2.5rem"}}>
                                <div className={style.spinner}></div>
                                <span> Cargando... </span>
                            </div>)
    }

    const productosFiltrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return(
        <div>
            <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", width:"100%"}}>
                <div className={style.container}>
                    {
                        cargando && productosFiltrados
                        ? ( <div className={style.loaderContainer}>
                                <div className={style.spinner}></div>
                                <span> Cargando... </span>
                            </div>)
                        : error 
                            ? <p>Error: {error}</p> 
                            : productosFiltrados.length === 0 
                                ? ( <div className={style.sinResultados}>
                                    {
                                        busqueda
                                            ? `No se encontraron productos que coincidan con "${busqueda}".`
                                            : "No hay productos disponibles."
                                    }
                                </div>) 
                                : <ProductosList productos={productosFiltrados} />
                    }
                </div>
            </div>
            <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                alCambiarPagina={irAPagina}
                deshabilitado={cargando}
            />
        </div>
    )
}

export default ProductosListContainer