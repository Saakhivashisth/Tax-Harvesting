const GainsCard = ({ title, data, type }) => {
  const stNet = data.stcg.profits - data.stcg.losses;
  const ltNet = data.ltcg.profits - data.ltcg.losses;
  const total = stNet + ltNet;

  const format = (v) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(v);

  const isPre = type === "pre";

  return (
    <div
      className={`rounded-2xl p-5 md:p-6 shadow-lg transition hover:scale-[1.02] ${
        isPre
          ? "bg-gray-800 text-white"
          : "bg-gradient-to-br from-blue-500 to-blue-700 text-white"
      }`}
    >
      <h2 className="text-lg md:text-xl font-semibold mb-4">
        {title}
      </h2>

      {/* STCG */}
      <div className="mb-4">
        <p className="text-sm opacity-80">Short Term</p>
        <p className="text-sm">Profit: {format(data.stcg.profits)}</p>
        <p className="text-sm">Loss: {format(data.stcg.losses)}</p>
        <p className="font-semibold">Net: {format(stNet)}</p>
      </div>

      {/* LTCG */}
      <div>
        <p className="text-sm opacity-80">Long Term</p>
        <p className="text-sm">Profit: {format(data.ltcg.profits)}</p>
        <p className="text-sm">Loss: {format(data.ltcg.losses)}</p>
        <p className="font-semibold">Net: {format(ltNet)}</p>
      </div>

      {/* TOTAL */}
      <div className="mt-5 text-lg font-bold border-t border-white/20 pt-3">
        Total: {format(total)}
      </div>
    </div>
  );
};

export default GainsCard;