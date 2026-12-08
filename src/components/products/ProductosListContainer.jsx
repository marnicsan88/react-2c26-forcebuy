import {useState, useEffect} from 'react'
import ProductosList from "./ProductosList.jsx"
import { useSearch } from "../../context/SearchContext";
import style from '../ListContainer.module.css'
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config.js';

const ProductosListContainer = () => {
    const { busqueda } = useSearch();
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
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
    }, []);

    const productosFiltrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return(
            <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", width:"100%"}}>
                <div className={style.container}>
                    {
                        cargando 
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
    )
}

export default ProductosListContainer