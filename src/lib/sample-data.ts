export type PricePoint = {
  date: string;
  price: number;
  buyAndHold: number;
  hypothesis: number;
};

export const sampleTqqqSeries: PricePoint[] = [
  { date: "2010-02", price: 8, buyAndHold: 100, hypothesis: 100 },
  { date: "2011-08", price: 11, buyAndHold: 138, hypothesis: 142 },
  { date: "2013-02", price: 18, buyAndHold: 225, hypothesis: 240 },
  { date: "2014-08", price: 30, buyAndHold: 375, hypothesis: 405 },
  { date: "2016-02", price: 28, buyAndHold: 350, hypothesis: 420 },
  { date: "2017-08", price: 55, buyAndHold: 688, hypothesis: 770 },
  { date: "2018-12", price: 42, buyAndHold: 525, hypothesis: 700 },
  { date: "2019-08", price: 60, buyAndHold: 750, hypothesis: 880 },
  { date: "2020-03", price: 38, buyAndHold: 475, hypothesis: 760 },
  { date: "2020-08", price: 90, buyAndHold: 1125, hypothesis: 1380 },
  { date: "2021-02", price: 130, buyAndHold: 1625, hypothesis: 1900 },
  { date: "2021-11", price: 88, buyAndHold: 1100, hypothesis: 1740 },
  { date: "2022-06", price: 28, buyAndHold: 350, hypothesis: 1180 },
  { date: "2022-12", price: 18, buyAndHold: 225, hypothesis: 1140 },
  { date: "2023-06", price: 38, buyAndHold: 475, hypothesis: 1620 },
  { date: "2023-12", price: 56, buyAndHold: 700, hypothesis: 2010 },
  { date: "2024-06", price: 72, buyAndHold: 900, hypothesis: 2380 },
  { date: "2024-12", price: 84, buyAndHold: 1050, hypothesis: 2710 },
  { date: "2025-04", price: 78, buyAndHold: 975, hypothesis: 2860 },
];

export const sampleStats = {
  cagrHypothesis: 32.4,
  cagrBuyHold: 16.1,
  maxDrawdownHypothesis: -38,
  maxDrawdownBuyHold: -82,
  winRate: 64,
  totalTrades: 47,
};
