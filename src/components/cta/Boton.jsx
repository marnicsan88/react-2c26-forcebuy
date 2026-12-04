import styles from "./Boton.module.css"
import {Link} from 'react-router-dom'

const Boton = ({to=false, children , color="", accion, disabled}) => {
    if(to){
        return(
            <Link to={to} className={`${styles.btn} ${styles[color]}`} disabled={disabled}>
                {children}
            </Link>
        )
    }

    return(
        <button className={`${styles.btn} ${styles[color]}`} onClick={accion} disabled={disabled}>
            {children}
        </button>
    )
}

export default Boton