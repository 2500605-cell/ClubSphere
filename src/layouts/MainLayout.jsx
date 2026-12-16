
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import ConnectionStatus from "../components/ConnectionStatus";

function MainLayout() {
  return (
    <>
      <Navbar />
      <ConnectionStatus />

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
