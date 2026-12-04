import { createContext, useState, useContext, useEffect } from "react";
import { db } from '../firebase/config';
import {doc, getDoc} from "firebase/firestore"
import {
  getAuth, //obtener autenticacion
  onAuthStateChanged, //esuccha cambios de estado
  signOut, //cerrar sesion
  createUserWithEmailAndPassword, //crear usuario con mail y pass
  signInWithEmailAndPassword, //iniciar usuario con mail y pass
} from "firebase/auth";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();
  
  //registrar usuario
  const signup = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  
  //inicio sesion
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };
  
  //cierra sesion
  const logout = () => {
    signOut(auth);
  };

  useEffect(() => {
    // onAuthStateChanged es el observador de Firebase
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Si hay un usuario, buscamos su rol en Firestore.
        const userDocRef = doc(db, "usuarios", currentUser.uid);
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists() && userDocSnap.data().rol === "admin") {
          // Si el documento existe y tiene rol de admin, lo asignamos.
          setUser({ ...currentUser, rol: "admin" });
        } else {
          // Para cualquier otro caso, es un usuario regular.
          setUser({ ...currentUser, rol: "user" });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    // Limpiamos el observador al desmontar
    return () => unsubscribe();
  }, []); 
  
  // Crear el objeto 'value' con TODAS las funciones definidas
  const value = {
    user,
    loading, 
    signup,
    login, // Ahora 'login' sí existe y se puede pasar
    logout,
  };
  // Retornar el Provider, asegurándonos de no renderizar hasta que cargue
  // Esto evita que los componentes hijos puedan acceder a 'user' cuando es null
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
