import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import ImportPage from "./pages/ImportPage";
import ManagePage from "./pages/ManagePage";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <NavBar />
      <main className="mx-auto max-w-7xl p-4">
        <Routes>
          <Route path="/" element={<ImportPage />} />
          <Route path="/manage" element={<ManagePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
