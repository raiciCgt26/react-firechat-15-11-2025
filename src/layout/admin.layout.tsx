import { Navigate, Outlet } from "react-router";
import { useSigninCheck } from "reactfire";

const AdminLayout = () => {
  const { status, data: SigninCheckResult, hasEmitted } = useSigninCheck();

  // console.log({
  //   status,
  //   SigninCheckResult,
  //   hasEmitted,
  // });

  // mostrar loading.. mientras se verifica el estado de la sesion

  if (status === "loading" || !hasEmitted) {
    return <div> Loading </div>;
  }

  // Redirigir si el usuario no esta autenticado
  if (status === "success" && !SigninCheckResult.signedIn) {
    return <Navigate to="/auth/login" replace></Navigate>;
  }

  return (
    <div>
      <Outlet></Outlet>
    </div>
  );
};
export default AdminLayout;
