import { BrowserRouter, Route, Routes } from "react-router-dom";
import DaftarSiswa from "./pages/daftarSiswa";
import TambahSiswa from "./pages/tambahSiswa";
import EditSiswa from "./pages/editSiswa";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DaftarSiswa />} />
          <Route path="/tambah" element={<TambahSiswa />} />
          <Route path="/edit/:id" element={<EditSiswa />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
