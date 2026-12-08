import styles from "./Header.module.css"
import logo from "../../assets/forcebuy.svg";
import Nav from "./Nav"
import { useSearch } from "../../context/SearchContext";
import { useAuth } from "../../context/AuthContext.jsx"
import { Link, useNavigate, useLocation } from "react-router-dom"

const Header = () => {
    const { user, logout } = useAuth();
    const { busqueda, setBusqueda } = useSearch();

    const navigate = useNavigate();
    const location = useLocation();

    const manejarCambio = (evento) => {
        const valor = evento.target.value;
        setBusqueda(valor);

        if (location.pathname !== "/productos") {
            navigate("/productos");
        }
    };

    return (
        <header>
            <div className={styles.header}>
                <div className={styles.bienvenida}>
                    <Link to="/">
                        <img className={styles.logo} src={logo} alt="logo de ForceBuy"/>
                        <h1>ForceBuy</h1>
                    </Link>
                </div>
                <Nav />
            </div>
            <div className={styles.headerSearch}>
                <form className={styles.searchForm} onSubmit={(evento) => evento.preventDefault()} >
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        className={styles.searchInput}
                        value={busqueda}
                        onChange={manejarCambio}
                    />
                    {busqueda && (
                        <button type="button" className={styles.clearButton} onClick={() => setBusqueda("")}>
                            ✕
                        </button>
                    )}
                </form>
                {
                    user &&
                    <div className={styles.usuario} style={{ display: "flex", alignItems: "center", justifyContent: "end", gap: "0.5rem", boxSizing: "border-box", fontSize:"0.8rem" }}>
                        <span>¡Hola, {user.email}!</span>
                        <button onClick={logout}>Cerrar Sesión</button>
                    </div>
                }
            </div>
        </header>
    )
}

export default Header;