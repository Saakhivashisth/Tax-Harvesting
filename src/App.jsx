import { useEffect, useState, useMemo } from "react";
import { fetchHoldings, fetchCapitalGains } from "./services/api";
import GainsCard from "./components/GainsCard";
import HoldingsTable from "./components/HoldingsTable";
import { calculateAfterHarvesting, getTotal } from "./utils/calculate";

function App() {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selected, setSelected] = useState([]);
  const [darkMode, setDarkMode] = useState(false); // ✅ FIX

  // Fetch APIs
  useEffect(() => {
    fetchHoldings().then(setHoldings);
    fetchCapitalGains().then((res) =>
      setCapitalGains(res.capitalGains)
    );
  }, []);

  // After harvesting
  const after = useMemo(() => {
    if (!capitalGains) return null;
    return calculateAfterHarvesting(capitalGains, selected);
  }, [capitalGains, selected]);

  // Loading
  if (!capitalGains) {
  return (
    <div className="min-h-screen flex items-center justify-center text-gray-500">
      Fetching portfolio data...
    </div>
  );
}

  const preTotal = getTotal(capitalGains.stcg, capitalGains.ltcg);
  const postTotal = after
    ? getTotal(after.stcg, after.ltcg)
    : 0;

  const savings = preTotal - postTotal;

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">

        <div className="max-w-5xl mx-auto">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">
              Tax Loss Harvesting
            </h1>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-1.5 text-sm rounded-md bg-gray-200 dark:bg-gray-700 dark:text-white"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <GainsCard title="Pre Harvesting" data={capitalGains} type="pre" />
            <GainsCard title="After Harvesting" data={after} type="post" />
          </div>

          {/* INFO */}
          {selected.length === 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Select assets to see tax harvesting impact
            </p>
          )}

          {/* SAVINGS */}
          {savings > 0 && (
            <div className="text-sm text-green-600 dark:text-green-400 mb-4">
              🎉 You’re going to save ₹{savings.toFixed(2)}
            </div>
          )}

          {/* TABLE */}
          <HoldingsTable
            holdings={holdings}
            selected={selected}
            setSelected={setSelected}
          />

        </div>
      </div>
    </div>
  ); // ✅ FIXED closing
}

export default App;