import { useState, useEffect } from 'react';
import styles from './Pages.module.css'
import gestionStyles from './Gestion.module.css'
import PanelItemContainer from '../components/panel/PanelItemContainer';

const Gestion = () => {
    const [tabActivo, setTabActivo] = useState('productos');

    return(
        <div className={styles.container}>
            <h1>Panel de Administración</h1>
            
            <div className={gestionStyles.tabs}>
                <button 
                    className={`${gestionStyles.tab} ${tabActivo === 'productos' ? gestionStyles.activeTab : ''}`}
                    onClick={() => setTabActivo('productos')}
                >
                    Productos
                </button>
                <button 
                    className={`${gestionStyles.tab} ${tabActivo === 'cupones' ? gestionStyles.activeTab : ''}`}
                    onClick={() => setTabActivo('cupones')}
                >
                    Cupones
                </button>
            </div>
            <div style={{width: "100%", paddingLeft:"1rem", paddingRight:"1rem", boxSizing: "border-box"}}>
                <PanelItemContainer tipoItem={tabActivo}/>
            </div>
        </div>
    )
}

export default Gestion;