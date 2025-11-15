import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useAuth } from "reactfire";

const Register = () => {
  const auth = useAuth();

  const handleClickGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      console.log("El usuario ha sido registrado exitosamente");
    } catch (error) {
      console.error("Error al registrarse con google intente de nuevo", error);
    }
  };

  return (
    <div>
      <h1>Register</h1>
      <button onClick={handleClickGoogle}>Sign in Google</button>
    </div>
  );
};
export default Register;
