import { useState } from "react";

export default function PlayerModal({ show, onClose, onAdd, positions }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(3);
  const [positionsSelected, setPositionsSelected] = useState([]);

  const toggle = (pos) => setPositionsSelected(prev => prev.includes(pos) ? prev.filter(x => x !== pos) : [...prev, pos]);

  const submit = () => {
    if (!name.trim()) return alert("Vui lòng nhập họ tên");
    const display = generateDisplay(name);
    onAdd({ id: Date.now().toString(), fullName: name, displayName: display, rating, positions: positionsSelected, present: true });
    setName(""); setRating(3); setPositionsSelected([]);
  }

  if (!show) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-gray-800 rounded-lg w-[430px] p-5 shadow-lg z-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Cầu thủ</h3>
          <button onClick={onClose} className="font-bold text-red-400">✕</button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Họ tên *</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded bg-slate-800" placeholder="Nguyễn Văn A" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Đánh giá</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} onClick={() => setRating(s)} className={`text-2xl ${rating >= s ? 'text-yellow-400' : ''}`}>★</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Vị trí (bấm theo thứ tự)</label>
            <div className="flex flex-wrap gap-2">
              {positions.map(p => (
                <button key={p} onClick={() => toggle(p)} className={`px-3 py-1 border rounded ${positionsSelected.includes(p) ? 'bg-slate-600' : ''}`}>{p}</button>
              ))}
            </div>
            {positionsSelected.length > 0 && <div className="text-xs text-slate-200 mt-1">Đã chọn: {positionsSelected.join(' → ')}</div>}
          </div>

          <div className="flex gap-2">
            <button onClick={submit} className="flex-1 bg-blue-600 text-white py-2 rounded">Thêm</button>
            <button onClick={() => { setName(''); setRating(3); setPositionsSelected([]); }} className="px-3 py-2 border rounded">Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function generateDisplay(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  const last = parts[parts.length - 1];
  const initials = parts.slice(0, -1).map(p => p[0].toUpperCase()).join('');
  return `${last}${initials}`;
}