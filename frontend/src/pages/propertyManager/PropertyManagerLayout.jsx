import { Outlet } from "react-router-dom";
import Header from "../../components/propertyManager//Header";
import TopNav from "../../components/admin/TopNav";
import Sidebar from "../../components/propertyManager/Sidebar";
import Footer from "../../components/admin/Footer";
import "../../assets/css/admin/AdminLayout.css";

export default function PropertyManagerLayout() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Header />
      <TopNav />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        {/* Footer lives in this column, so the sidebar never sits beside it */}
        <div className="content-col flex-grow-1 d-flex flex-column">
          <main className="d-flex justify-content-center p-md-4">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}