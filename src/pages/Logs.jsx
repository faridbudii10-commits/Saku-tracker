import { useState, useEffect } from 'react';
import { Trash2, Edit } from 'lucide-react';
import { supabase } from '../lib/supabase.js';
import Swal from 'sweetalert2';
import Modals from '../components/layout/Modals.jsx'

const Logs = () => {
  //Buat state untuk nyimpan data data awal array kosong, data
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [isLoading, setIsLoading] = useState(true)

  const handleEdit = (item) => {
    setEditData(item);
    setIsModalOpen(true);
  };
  const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(angka);

  const fetchData = async () => {
    //Tarik data dari tabel jurnal_saku
    setIsLoading(true);
    try {
      const { data: records, error } = await supabase
        .from('jurnal_saku')
        .select('*')
        .order('created_at', { asceding: false });

      //Kalau datanya dapet, masukin ke state
      if (records) {
        setData(records);
      }
    } catch (error) {
      console.log('Error bos!', error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  //Fungsi DELETE
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Yakin dihapus?',
      text: 'Data yang dihapus tidak bisa dikembalikan!',
      icon: 'warning',
      showCancelButton: true,
      confirmbuttonColor: '#10b981',
      cancelButtonColor: '#ef444',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal',
    });

    if (result.isConfirmed) {
      setIsLoading(true);
      try {
        await supabase.from('jurnal_saku').delete().eq('id', id);

        Swal.fire('Terhapus!', 'Catatan berhasil di buang!', 'success');
        fetchData();
      } catch {
        Swal.fire('Error!', 'Gagal menghapus data!', 'error');
      } finally {
        setIsLoading(false);
      }
    }
  };
  return (
    <div className="p-5 pb-24 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-extrabold text-gray-800 mb-6">
        Riwayat Jajan
      </h1>

      <div className="flex flex-col gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex justify-between items-center"
          >
            {/* Kiri */}
            <div>
              <p className="text-sm text-gray-500">{item.catatan}</p>
              <p className="font-bold text-gray-800">{item.kategori}</p>
            </div>

            {/* Kanan */}
            <div className="flex flex-col items-end gap-2">
              <span
                className={`font-bold ${
                  item.jenis === 'Pemasukan' ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {item.jenis === 'Pemasukan' ? '+' : '-'}{' '}
                {formatRupiah(item.nominal)}
              </span>

              <div onClick={() => handleEdit(item)} className="flex gap-3 text-gray-400">
                <button className="hover:text-blue-500">
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-20 mb-4 text-gray-400">
            <div className="text-6xl mb-4">🥺</div>
            <p className="font-medium text-lg">Belum ada riwayat catatan</p>
            <p className="text-sm">Mulai catat keuanganmu hari ini!</p>
          </div>
        )}
      </div>
      <Modals
      isOpen={isModalOpen}
      onClose={() => {
        setIsModalOpen(false);
        setEditData(null);
      }}
      fetchData={fetchData}
      editData={editData}/>
    </div>
  );
};

export default Logs;
