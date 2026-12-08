import { useEffect } from "react";

// const prodi = [
//   { _id: '1', kode: 'SI', nama: 'Sistem Informasi' },
//   { _id: '2', kode: 'TI', nama: 'Teknik Informatika' },
//   { _id: '3', kode: 'AK', nama: 'Akuntansi' },
//   { _id: '4', kode: 'MJ', nama: 'Manajemen' },
//   { _id: '5', kode: 'TE', nama: 'Teknik Elektro' },
//   { _id: '6', kode: 'DKV', nama: 'Desain Komunikasi Visual' },
// ];

function TabelProdi({ data }) {
  return (
    <div className="kartu tabel-wrap">
      <table>
        <thead>
          <tr><th>Kode</th><th>Nama</th></tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p._id}>
              <td><b>{p.kode}</b></td>
              <td>{p.nama}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [prodi, setProdi] = useState([]); // state prodi untuk menyimpan data respon backend
  const [loading, setLoading] = useState(true); // state loading untuk menampilkan status membuat semua data sebelum tampil data prodi
  const [error, setError] = useState(null); // state error untuk menyimpan error dari backend

  useEffect(() => {
    fetch('/api/prodi') // proses ambil backend
      .then((res) => {
        if (!res.ok) throw new Error(`Gagal memuat (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) => setProdi(data)) // data respon di simpan ke state prodi melalui setter setProdi
      .catch((err) => setError(err.message)) // jika terjadi error, message error melalui setError
      .finally(() => setLoading(false)); // state loading diubah menjadi false
  }, []);



  return (
    <main className="konten">
      <h1>Program Studi</h1>
      {/* <p className="redup">Ada {prodi.length} prodi.</p> */}
      {/* <ul>
        {prodi.map((p) => (
          <li key={p._id}>{p.kode} — {p.nama}</li>
        ))}
      </ul> */}

      {/* <TabelProdi data={prodi}/> */}

      {loading && <p className="redup">Memuat…</p>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && <TabelProdi data={prodi} />}
    </main>
  );
}