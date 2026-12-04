import styles from "./FormProducto.module.css";
import Boton from "../cta/Boton";

const FormProducto = ({
    manejarCambio,
    manejarEnvio,
    manejarCambioImagen,
    datosForm,
    cargando,
    errores = {},
    esEdicion
}) => {
    return (
        <form className={styles.formulario} onSubmit={manejarEnvio} noValidate>
            <div className={styles.grupoInput}>
                <label className={styles.label}>Nombre: </label>
                <input
                    name="nombre"
                    type="text"
                    placeholder="Ej: Super sable de luz"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    className={`${styles.input} ${errores.nombre ? styles.inputError : ""}`}
                />
                {errores.nombre && <span className={styles.mensajeError}>{errores.nombre}</span>}
            </div>

            <div className={styles.grupoInput}>
                <label className={styles.label}>Precio (AR$)</label>
                <input
                    name="precio"
                    type="number"
                    placeholder="Ej: 15000"
                    value={datosForm.precio}
                    onChange={manejarCambio}
                    className={`${styles.input} ${errores.precio ? styles.inputError : ""}`}
                />
                {errores.precio && <span className={styles.mensajeError}>{errores.precio}</span>}
            </div>

            <div className={styles.grupoInput}>
                <label className={styles.label}>Stock disponible</label>
                <input
                    name="stock"
                    type="number"
                    placeholder="Ej: 10"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    className={`${styles.input} ${errores.stock ? styles.inputError : ""}`}
                />
                {errores.stock && <span className={styles.mensajeError}>{errores.stock}</span>}
            </div>

            <div className={styles.grupoInput}>
                <label className={styles.label}>Categoría</label>
                <select
                    name="categoria"
                    value={datosForm.categoria || ""}
                    onChange={manejarCambio}
                    className={`${styles.select} ${errores.categoria ? styles.inputError : ""}`}
                >
                    <option value="" disabled>Selecciona una categoría</option>
                    <option value="padawan">Padawan</option>
                    <option value="jedi">Maestro Jedi</option>
                    <option value="sith">Sith</option>
                </select>
                {errores.categoria && <span className={styles.mensajeError}>{errores.categoria}</span>}
            </div>

            <div className={styles.grupoInput}>
                <label className={styles.label}>Descripción</label>
                <textarea
                    name="descripcion"
                    placeholder="Escribe los detalles del producto..."
                    value={datosForm.descripcion}
                    onChange={manejarCambio}
                    className={`${styles.textarea} ${errores.descripcion ? styles.inputError : ""}`}
                />
                {errores.descripcion && <span className={styles.mensajeError}>{errores.descripcion}</span>}
            </div>

            <div className={styles.grupoInput}>
                <label className={styles.label}>
                    {esEdicion ? "Cambiar Imagen (Opcional)" : "Imagen del Producto"}
                </label>
                <input
                    name="imagen"
                    type="file"
                    accept="image/*"
                    onChange={manejarCambioImagen}
                    className={`${styles.input} ${errores.imagen ? styles.inputError : ""}`}
                />
                {errores.imagen && <span className={styles.mensajeError}>{errores.imagen}</span>}
        
                {esEdicion && datosForm.foto && (
                    <div>
                        <span style={{ fontSize: "0.75rem", color: "#666" }}>Imagen actual:</span>
                        <br />
                        <img src={datosForm.foto} alt="Vista previa" className={styles.previewImagen} />
                    </div>
                )}
            </div>

            <Boton color="azul" disabled={cargando}>
                {cargando
                    ? "Procesando..."
                    : esEdicion
                        ? "Guardar Cambios"
                        : "Crear Producto"}
            </Boton>
        </form>
    );
};

export default FormProducto;