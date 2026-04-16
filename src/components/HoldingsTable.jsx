import { useRef, useEffect } from "react";

const HoldingsTable = ({ holdings, selected, setSelected }) => {
  const checkboxRef = useRef();

  const toggleRow = (asset) => {
    setSelected((prev) => {
      const exists = prev.find((s) => s.coin === asset.coin);
      return exists
        ? prev.filter((s) => s.coin !== asset.coin)
        : [...prev, asset];
    });
  };

  const toggleAll = () => {
    selected.length === holdings.length
      ? setSelected([])
      : setSelected(holdings);
  };

  // ✅ Select-all logic
  const allSelected = holdings.length > 0 && selected.length === holdings.length;
  const someSelected = selected.length > 0 && !allSelected;

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const format = (v) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(v);

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="sticky top-0 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-xs uppercase tracking-wide">
            <tr>
              <th className="py-3 px-3">
                <input
                  type="checkbox"
                  ref={checkboxRef}
                  onChange={toggleAll}
                  checked={allSelected}
                />
              </th>
              <th className="text-left px-3">Asset</th>
              <th className="px-3">Holdings</th>
              <th className="px-3">Avg Buy</th>
              <th className="px-3">Current</th>
              <th className="px-3">ST Gain</th>
              <th className="px-3">LT Gain</th>
              <th className="px-3">Sell</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {holdings.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-8 text-gray-400">
                  No assets found
                </td>
              </tr>
            ) : (
              holdings.map((asset) => {
                const checked = selected.some((s) => s.coin === asset.coin);

                return (
                  <tr
                    key={asset.coin}
                    className={`border-t transition duration-200 ${
                      checked
                        ? "bg-blue-50 dark:bg-blue-900/30"
                        : "hover:bg-gray-50 dark:hover:bg-gray-300"
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRow(asset)}
                      />
                    </td>

                    {/* Asset */}
                    <td className="flex items-center gap-3 px-3 py-3">
                      <img
                        src={asset.logo}
                        alt={asset.coin}
                        className="w-7 h-7 rounded-full"
                      />
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white">
                          {asset.coin}
                        </p>
                        <p className="text-xs text-gray-400">
                          {asset.coinName}
                        </p>
                      </div>
                    </td>

                    {/* Holdings */}
                    <td className="px-3">{asset.totalHolding}</td>

                    {/* Prices */}
                    <td className="px-3">{format(asset.averageBuyPrice)}</td>
                    <td className="px-3">{format(asset.currentPrice)}</td>

                    {/* ST Gain */}
                    <td
                      className={`px-3 ${
                        asset.stcg.gain >= 0
                          ? "text-green-600 font-medium"
                          : "text-red-600 font-medium"
                      }`}
                    >
                      {format(asset.stcg.gain)}
                    </td>

                    {/* LT Gain */}
                    <td
                      className={`px-3 ${
                        asset.ltcg.gain >= 0
                          ? "text-green-600 font-medium"
                          : "text-red-600 font-medium"
                      }`}
                    >
                      {format(asset.ltcg.gain)}
                    </td>

                    {/* Sell */}
                    <td className="px-3 font-medium text-gray-700 dark:text-gray-200">
                      {checked ? asset.totalHolding : "-"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HoldingsTable;