import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export const EditSiswa = () => {
  const [kodeSiswa, setKodeSiswa] = useState("");
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tglLahir, setTglLahir] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getSiswaById = async () => {
      const response = await axios.get(
        `http://localhost:3001/api/siswa/${id}`,
      );
      const data = Array.isArray(response.data)
        ? response.data[0]
        : response.data;
      setKodeSiswa(data.kode_siswa || "");
      setNama(data.nama || "");
      setAlamat(data.alamat || "");
      setTglLahir(data.tgl_lahir ? data.tgl_lahir.slice(0, 10) : "");
      setJurusan(data.jurusan || "");
    };
    getSiswaById();
  }, [id]);

  const updateSiswa = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      await axios.put(`http://localhost:3001/api/siswa/${id}`, {
        kode_siswa: kodeSiswa,
        nama: nama,
        alamat: alamat,
        tgl_lahir: tglLahir,
        jurusan: jurusan,
      });
      navigate("/");
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Gagal memperbarui data siswa",
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-sky-600"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Kembali ke Daftar Siswa
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/70 px-6 py-5 sm:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              Edit Data Siswa
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Perbarui informasi biodata siswa yang dipilih.
            </p>
          </div>
          <span className="rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-sky-700">
            Edit Mode
          </span>
        </div>

        <form onSubmit={updateSiswa} className="space-y-5 p-6 sm:p-8">
          {errorMessage && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="kode_siswa"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Kode Siswa
              </label>
              <input
                id="kode_siswa"
                type="text"
                value={kodeSiswa}
                onChange={(e) => setKodeSiswa(e.target.value)}
                placeholder="Contoh: SIS-001"
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10"
              />
            </div>

            <div>
              <label
                htmlFor="tgl_lahir"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
              >
                Tgl Lahir
              </label>
              <input
                id="tgl_lahir"
                type="date"
                value={tglLahir}
                onChange={(e) => setTglLahir(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="nama"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Nama
            </label>
            <input
              id="nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="jurusan"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Jurusan
            </label>
            <input
              id="jurusan"
              type="text"
              value={jurusan}
              onChange={(e) => setJurusan(e.target.value)}
              placeholder="Contoh: Rekayasa Perangkat Lunak"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="alamat"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Alamat
            </label>
            <textarea
              id="alamat"
              rows={3}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Masukkan alamat lengkap siswa"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <Link
              to="/"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-800"
            >
              Batal
            </Link>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sky-200 transition hover:bg-sky-700 active:scale-[0.98]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSiswa;
