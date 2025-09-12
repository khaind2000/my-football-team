export default function PlayerList({ players, onRemove, onTogglePresent }) {
  if (players.length === 0) return <div className="text-sm text-slate-500">Chưa có cầu thủ</div>;
  return (
    <div className="space-y-2">
      {players.map(p => (
        <div key={p.id} className="p-3 bg-black border rounded flex items-center justify-between">
          <div>
            <div className="font-medium">{p.fullName} <span className="ml-2 text-slate-400">({p.displayName})</span></div>
            <div className="text-slate-400">
              <span>
                {[1, 2, 3, 4, 5].map(s => (
                  <span key={s} className={p.rating >= s ? 'text-yellow-400' : ''}>★</span>
                ))}
              </span>
              {p.positions && <span className="text-xs ml-3">• {p.positions?.join(" → ")}</span>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1 min-w-max">
              <input type="checkbox" checked={p.present ?? true} onChange={() => onTogglePresent(p.id)} />
              <span className="text-sm">Có mặt</span>
            </label>
            <button onClick={() => onRemove(p.id)} className="text-red-500">Xóa</button>
          </div>
        </div>
      ))}
    </div>
  );
}