import React from "react";
import axios from "axios";
import useSWR from "swr";
import { Link } from "react-router-dom";

const fetcher = async (url) => {
  const response = await axios.get(url, {
    headers: { Accept: "application/json" },
  });
  return response.data;
};

const formatDate = (isoDate) => {
  if (!isoDate) return "-";
  return new Date(isoDate).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const DaftarSiswa = () => {
  const { data, error, isLoading, mutate } = useSWR(
    "http://localhost:3001/api/siswa",
    fetcher,
  );

  const deleteSiswa = async (id, nama) => {
    if (window.confirm(`Apakah kamu yakin ingin menghapus "${nama}"?`)) {
      await axios.delete(`http://localhost:3001/api/siswa/${id}`);
      mutate();
    }
  };

  if (error) {
    return (
      <div className="px-4 py-12">
        <div className="mx-auto max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-base font-semibold text-red-700">
            Gagal Memuat Data
          </p>
          <p className="mt-1 text-sm text-red-600/80">
            Pastikan server API berjalan di port 3001 dan coba muat ulang
            halaman.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Daftar Data Siswa
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isLoading
              ? "Memuat daftar siswa..."
              : `Menampilkan total ${data.length} siswa`}
          </p>
        </div>

        <Link
          to="/tambah"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sky-200 transition-all hover:bg-sky-700 active:scale-[0.98]"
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
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Tambah Data Siswa
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-sky-100 bg-sky-50/70 text-xs font-semibold uppercase tracking-wider text-sky-900">
                <th className="w-14 px-5 py-4 text-center">No</th>
                <th className="px-5 py-4">Kode Siswa</th>
                <th className="px-5 py-4">Nama</th>
                <th className="px-5 py-4">Alamat</th>
                <th className="px-5 py-4">Tgl Lahir</th>
                <th className="px-5 py-4">Jurusan</th>
                <th className="w-40 px-5 py-4 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 bg-white">
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-5 py-4">
                      <div className="mx-auto h-4 w-6 rounded bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-4 w-20 rounded bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-4 w-36 rounded bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-4 w-44 rounded bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-4 w-24 rounded bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-5 w-24 rounded-full bg-slate-200" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="ml-auto h-7 w-28 rounded-lg bg-slate-200" />
                    </td>
                  </tr>
                ))}

              {!isLoading && data.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    <p className="font-medium text-slate-700">
                      Belum ada data siswa
                    </p>
                    <p className="mt-1 text-xs">
                      Klik tombol "Tambah Data Siswa" di atas untuk mulai
                      menambahkan data.
                    </p>
                  </td>
                </tr>
              )}

              {!isLoading &&
                data.map((siswa, index) => (
                  <tr
                    key={siswa.id}
                    className="transition-colors hover:bg-sky-50/40"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-center font-medium text-slate-400">
                      {index + 1}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-sky-700">
                      {siswa.kode_siswa}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                      {siswa.nama}
                    </td>
                    <td className="max-w-xs truncate px-5 py-4 text-slate-600">
                      {siswa.alamat}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(siswa.tgl_lahir)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-600/20">
                        {siswa.jurusan}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          to={`/edit/${siswa.id}`}
                          className="rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-1.5 text-xs font-medium text-sky-700 transition hover:bg-sky-600 hover:text-white"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteSiswa(siswa.id, siswa.nama)}
                          className="rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-600 hover:text-white"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DaftarSiswa;
