const StatsCard = ({ title, count, icon, color }) => {
  return (
    <div
      className={`p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 bg-white`}
    >
      <div className={`text-3xl p-4 rounded-lg ${color}`}>{icon}</div>
      <div>
        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
          {title}
        </p>
        <h3 className="text-3xl font-bold text-slate-800">{count}</h3>
      </div>
    </div>
  );
};

export default StatsCard;
