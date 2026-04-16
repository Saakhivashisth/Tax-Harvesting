import holdings from "../data/holdings.json";

// Holdings API
export const fetchHoldings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(holdings);
    }, 500);
  });
};

//  Capital Gains API (ADD THIS BELOW)
export const fetchCapitalGains = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        capitalGains: {
          stcg: {
            profits: 70200.88,
            losses: 1548.53
          },
          ltcg: {
            profits: 5020,
            losses: 3050
          }
        }
      });
    }, 500);
  });
};