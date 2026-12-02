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
      <div>
        <h2>Gagal Memuat Data</h2>
        <p>Pastikan server API berjalan di port 3001.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daftar Siswa</h1>
      <p>
        <Link to="/tambah">+ Tambah Data Siswa</Link>
      </p>

      {isLoading ? (
        <p>Memuat data...</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>No</th>
              <th>Kode Siswa</th>
              <th>Nama Siswa</th>
              <th>Alamat Siswa</th>
              <th>Tgl Siswa</th>
              <th>Jurusan Siswa</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={7}>Belum ada data siswa</td>
              </tr>
            ) : (
              data.map((siswa, index) => (
                <tr key={siswa.id}>
                  <td>{index + 1}</td>
                  <td>{siswa.kode_siswa}</td>
                  <td>{siswa.nama_siswa}</td>
                  <td>{siswa.alamat_siswa}</td>
                  <td>{siswa.tgl_siswa ? siswa.tgl_siswa.slice(0, 10) : ""}</td>
                  <td>{siswa.jurusan_siswa}</td>
                  <td>
                    <Link to={`/edit/${siswa.id}`}>Edit</Link>{" "}
                    <button
                      type="button"
                      onClick={() => deleteSiswa(siswa.id, siswa.nama_siswa)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DaftarSiswa;
