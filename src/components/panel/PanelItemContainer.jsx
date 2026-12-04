import {useState, useEffect} from 'react'
import PanelItemList from './PanelItemList.jsx'
import Boton from '../cta/Boton.jsx'
import style from '../ListContainer.module.css'
import panelStyle from "./PanelItemContainer.module.css"
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/config.js';
import FormProductContainer from '../products/FormProductoContainer.jsx'

const PanelItemContainer = ({tipoItem}) => {
    const [items, setItems] = useState([])
    const [tipoCargado, setTipoCargado] = useState('')
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [modalAbierto, setModalAbierto] = useState(false);

    const fetchItems = async (activo) => {
        setCargando(true);
        setError('');
        try{
            if(!activo())
                return
            const collectionDB = collection(db,tipoItem)
            const res = await getDocs(collectionDB)
            setItems(
                res.docs.map((doc) => {
                    return{...doc.data(),id: doc.id}
                })
            );
            setTipoCargado(tipoItem)
        } catch(error) {
            if(activo()) setError(error.message);
        } finally {
            if(activo()) setCargando(false) 
        }
    }

    useEffect(() => {
        let activo = true
        fetchItems(() => activo)
        return () => {
            activo = false;
        };
    }, [tipoItem]);

      const abrirModalAgregar = () => {
        setProductoAEditar(null);
        setModalAbierto(true);
    };

    const abrirModalEditar = (producto) => {
        setProductoAEditar(producto);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        setProductoAEditar(null);
        setModalAbierto(false);
    };

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (confirmacion) {
            try{
                setError('');
                setCargando(true);
                const docRef = doc(db, tipoItem, id);
                await deleteDoc(docRef);
                setItems(items.filter(item => item.id !== id));
                alert("Producto eliminado.");
            }catch(error){
                setError(error.message);
            }finally{
                setCargando(false)
            }
        }
    }

    const handleProductoGuardado = (productoGuardado, esEdicion) => {
        if (esEdicion) {
            setItems(prev => prev.map(p => p.id === productoGuardado.id ? productoGuardado : p));
        } else {
            setItems(prev => [...prev, productoGuardado]);
        }
        cerrarModal();
    }
    
    const capitalize = (texto) => {
        return texto.charAt(0).toUpperCase() + texto.slice(1);    
    }

    return(
        <div>
            <h2>Listado de {capitalize(tipoItem)}</h2>
            <div className={panelStyle.agregarNuevo}>
                <Boton color='verde' accion={() => abrirModalAgregar()}>Agregar Nuevo</Boton>
            </div>
            <div className={panelStyle.container}>
                {
                    cargando || tipoCargado != tipoItem
                    ? ( <div className={style.loaderContainer}>
                            <div className={style.spinner}></div>
                            <span> Cargando... </span>
                        </div>)
                    : error ? <p>Error: {error}</p> 
                    : <PanelItemList items={items} tipoItem={tipoItem} eliminar={handleDelete} 
                        editar={(producto) => abrirModalEditar(producto)}/>
                }
            </div>

            {modalAbierto && (
                <div className={panelStyle.modalOverlay} onClick={cerrarModal}>
                <div className={panelStyle.modalContent} onClick={(e) => e.stopPropagation()}>
                    <div className={panelStyle.modalHeader}>
                    <h3 className={panelStyle.sectionTitle}>
                        {productoAEditar ? 'Editar Producto' : 'Agregar Nuevo Producto'}
                    </h3>
                    <button className={panelStyle.btnClose} onClick={cerrarModal}>✕</button>
                    </div>

                    <FormProductContainer 
                        handleProductoGuardado={(producto,esEdicion) => handleProductoGuardado(producto,esEdicion)}
                        productoAEditar={productoAEditar}
                    />
                </div>
                </div>
            )}
        </div>
    )
}

export default PanelItemContainer