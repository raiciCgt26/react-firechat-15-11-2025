import { useAuth, useUser } from "reactfire";

const Dashboard = () => {
  const auth = useAuth();
  const { data: user } = useUser();

  return (
    <div>
      <h1>Pagina de incio</h1>
      <p>Bienvenid@, {user?.displayName || "Guest/ Invitado"}!</p>
      <p>Email: {user?.email || "Not Provided"}!</p>
      <button onClick={() => auth.signOut()}>Sign Out</button>
    </div>
  );
};
export default Dashboard;
