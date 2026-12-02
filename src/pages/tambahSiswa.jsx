import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const TambahSiswa = () => {
  const [kodeSiswa, setKodeSiswa] = useState("");
  const [namaSiswa, setNamaSiswa] = useState("");
  const [alamatSiswa, setAlamatSiswa] = useState("");
  const [tglSiswa, setTglSiswa] = useState("");
  const [jurusanSiswa, setJurusanSiswa] = useState("");
  const navigate = useNavigate();

  const simpanSiswa = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3001/api/siswa", {
      kode_siswa: kodeSiswa,
      nama_siswa: namaSiswa,
      alamat_siswa: alamatSiswa,
      tgl_siswa: tglSiswa,
      jurusan_siswa: jurusanSiswa,
    });
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <p>
        <Link to="/">Kembali ke Daftar Siswa</Link>
      </p>
      <h1>Tambah Data Siswa</h1>

      <form onSubmit={simpanSiswa}>
        <div>
          <label htmlFor="kode_siswa">Kode Siswa</label>
          <br />
          <input
            id="kode_siswa"
            type="text"
            value={kodeSiswa}
            onChange={(e) => setKodeSiswa(e.target.value)}
            required
          />
        </div>
        <br />

        <div>
          <label htmlFor="nama_siswa">Nama Siswa</label>
          <br />
          <input
            id="nama_siswa"
            type="text"
            value={namaSiswa}
            onChange={(e) => setNamaSiswa(e.target.value)}
            required
          />
        </div>
        <br />

        <div>
          <label htmlFor="alamat_siswa">Alamat Siswa</label>
          <br />
          <textarea
            id="alamat_siswa"
            value={alamatSiswa}
            onChange={(e) => setAlamatSiswa(e.target.value)}
            required
          />
        </div>
        <br />

        <div>
          <label htmlFor="tgl_siswa">Tgl Siswa</label>
          <br />
          <input
            id="tgl_siswa"
            type="date"
            value={tglSiswa}
            onChange={(e) => setTglSiswa(e.target.value)}
            required
          />
        </div>
        <br />

        <div>
          <label htmlFor="jurusan_siswa">Jurusan Siswa</label>
          <br />
          <input
            id="jurusan_siswa"
            type="text"
            value={jurusanSiswa}
            onChange={(e) => setJurusanSiswa(e.target.value)}
            required
          />
        </div>
        <br />

        <button type="submit">Simpan</button>{" "}
        <Link to="/">Batal</Link>
      </form>
    </div>
  );
};

export default TambahSiswa;
