import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 
import Boton from '../components/cta/Boton'
import styles from "./Login.module.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const { login } = useAuth(); 

    const manejarLogin = async (evento) => {
        evento.preventDefault();
        try {
            await login(email, password);
            alert("¡Inicio de sesión exitoso!");
            navigate("/");
        } catch (error) {
            console.error("Error en el login:", error.code, error.message);
            alert("Error: " + error.message);
        }
    };

    return (
        <div className={styles.loginWrapper}>
            <div className={styles.loginCard}>
                <h2 className={styles.titulo}>Iniciar Sesión</h2>
                <form onSubmit={manejarLogin} className={styles.form}>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        className={styles.input}
                        onChange={(evento) => setEmail(evento.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(evento) => setPassword(evento.target.value)}
                        className={styles.input}
                        required
                    />
                    <Boton color="azul" type="submit">Ingresar</Boton>
                    <p className={styles.registroTexto}>
                        ¿No estás registrado?{" "}
                        <Link to="/registro" className={styles.registroLink}>
                            Regístrate
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;