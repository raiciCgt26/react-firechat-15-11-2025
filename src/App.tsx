import { Route, Routes } from "react-router";
import RootLayout from "./layout/root.layout";
import PublicLayout from "./layout/public.layout";
import AdminLayout from "./layout/admin.layout";
import AuthLayout from "./layout/auth.layout";
import HomePage from "./pages/public/home.page";
import Dashboard from "./pages/admin/dashboard.pages";
import Profile from "./pages/admin/profile.pages";
import Chat from "./pages/admin/chat.pages";
import Login from "./pages/auth/login.page";
import Register from "./pages/auth/register.page";
import NotFound from "./pages/public/not-found";

const App = () => {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* public */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* private */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="chat" element={<Chat />} />
        </Route>

        {/* Auth */}
        <Route path="auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
