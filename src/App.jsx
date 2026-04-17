import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Navbar from './components/layout/Navbar';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [pin, setPin] = useLocalStorage('saku_pin', null);
  const [inputPin, setInputPin] = useState('');

  const handleKeypad = (angka) => {
    if (inputPin.length < 4) {
      setInputPin(inputPin + angka);
    }
  };

  const hapusSatu = () => {
    setInputPin(inputPin.slice(0, -1));
  };

  if (pin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-xl shadow-md w-80 text-center">
          <h1 className="text-xl font-bold mb-2">Buat PIN Keamanan</h1>
          <p className="text-sm text-gray-500 mb-4">Masukkan PIN 4 digit</p>
          {/* Tampilan Bulatan PIN (Titik Titik) */}
          <div className="text-4xl tracking-[1em] font-bold mb-8 text-emerald-800">
            {inputPin
              .padEnd(4, '_')
              .replace(/./g, (c) => (c === '_' ? '_' : '•󠁏'))}
          </div>

          {/* Wadah Keypad */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-[250px] mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleKeypad(num.toString())}
                className="bg-white text-2xl font-bold py-4 rounded-full shadow-sm hover:bg-emerald-100 transition active:scale-95"
              >
                {num}
              </button>
            ))}
            <div></div>
            <button
              onClick={() => handleKeypad('0')}
              className="bg-white text-2xl font-bold py-4 rounded-full shadow-sm hover:bg-emerald-100 transition active:scale-95"
            >
              0
            </button>
            <button
              onClick={hapusSatu}
              className="bg-red-100 text bg-red-500 text-xl font-bold py4 rounded-full shadow-sm hover:bg-red-200 transition active: scale-95"
            >
              DEL
            </button>
          </div>

          {/* <input
            type="password"
            maxLength={4}
            value={inputPin}
            onChange={(e) => setInputPin(e.target.value)}
            className="w-full text-center text-2xl tracking-widest border rounded-lg p-2 mb-4"
          /> */}

          <button
            onClick={() => {
              if (inputPin.length === 4) {
                setPin(inputPin);
              } else {
                alert('PIN harus 4 digit!');
              }
            }}
            className="w-full bg-blue-500 text-white py-2 rounded-lg"
          >
            Simpan PIN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-sm bg-gray-50 min-h-screen relative shadow-2xl border">
        <Router>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/logs" element={<Logs />} />
          </Routes>
          <Navbar />
        </Router>
      </div>
    </div>
  );
}

export default App;
