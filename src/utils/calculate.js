export const calculateAfterHarvesting = (initial, selected) => {
  let stcg = { ...initial.stcg };
  let ltcg = { ...initial.ltcg };

  selected.forEach((asset) => {
    // STCG
    if (asset.stcg.gain > 0) {
      stcg.profits += asset.stcg.gain;
    } else {
      stcg.losses += Math.abs(asset.stcg.gain);
    }

    // LTCG
    if (asset.ltcg.gain > 0) {
      ltcg.profits += asset.ltcg.gain;
    } else {
      ltcg.losses += Math.abs(asset.ltcg.gain);
    }
  });

  return { stcg, ltcg };
};

export const getNet = (p, l) => p - l;

export const getTotal = (stcg, ltcg) => {
  return getNet(stcg.profits, stcg.losses) +
         getNet(ltcg.profits, ltcg.losses);
};