import { useEffect, useState } from "react";
import PlayerModal from "./components/PlayerModal";
import PlayerList from "./components/PlayerList";
import { POSITIONS } from "./types";

export default function App() {
  const [players, setPlayers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        const res = await fetch("/players.json");
        if (!res.ok) throw new Error("Không có sẵn dữ liệu cầu thủ hợp lệ nào");
        const data = await res.json();
        setPlayers(data);
      } catch (err) {
        console.warn(err);
        setPlayers([]);
      } finally {
        setLoading(false);
      }
    };
    loadPlayers();
  }, []);

  const addPlayer = (p) => setPlayers(prev => [...prev, p]);
  const removePlayer = (id) => setPlayers(prev => prev.filter(x => x.id !== id));
  const togglePresent = (id) => setPlayers(prev => prev.map(x => x.id === id ? { ...x, present: !x.present } : x));

  if (loading) return <Loading />;
  return (
    <div className="min-h-screen p-6 dark bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold flex items-center gap-3">⚽ Team</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded shadow" onClick={() => setShowModal(true)}>+ Thêm cầu thủ</button>
          </div>
        </header>
        <div className="grid md:grid-cols-2 gap-6">
          <section>
            <div className="mb-3 font-bold text-slate-300">Danh sách cầu thủ ({players.length})</div>
            <PlayerList players={players} onRemove={removePlayer} onTogglePresent={togglePresent} />
          </section>
        </div>
      </div>
      <PlayerModal show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={(p) => { addPlayer(p); setShowModal(false); }}
        positions={POSITIONS}
      />
    </div>
  );
}

function Loading() {
  return (
    <div className="flex items-center justify-center h-full p-8">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}