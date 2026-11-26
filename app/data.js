// National statistics data for StatAtlas.
// Figures are rounded, drawn from the World Bank's World Development Indicators,
// the UN World Population Prospects 2024, ILO modelled estimates, ITU and the
// Global Carbon Budget 2024. Every indicator carries its reference year and
// source; the Sources page lists them all in full.

export const INDICATORS = [
  { id: 'population', name: 'Population', unit: 'million people', year: 2024, source: 'UN World Population Prospects 2024', short: 'How many people live in the country.', format: 'millions' },
  { id: 'gdp', name: 'Gross domestic product', unit: 'US$ trillion', year: 2024, source: 'World Bank, World Development Indicators', short: 'The value of all goods and services produced in a year.', format: 'trillions' },
  { id: 'gdpPerCapita', name: 'GDP per capita', unit: 'US$', year: 2024, source: 'World Bank, World Development Indicators', short: 'Average economic output per person.', format: 'dollars' },
  { id: 'lifeExpectancy', name: 'Life expectancy at birth', unit: 'years', year: 2023, source: 'World Bank, World Development Indicators', short: 'How long a newborn can expect to live on average.', format: 'years' },
  { id: 'unemployment', name: 'Unemployment rate', unit: '% of labour force', year: 2024, source: 'ILO modelled estimates', short: 'Share of the labour force without work but available and looking.', format: 'percent' },
  { id: 'medianAge', name: 'Median age', unit: 'years', year: 2024, source: 'UN World Population Prospects 2024', short: 'The age that splits the population in half.', format: 'years' },
  { id: 'urban', name: 'Urban population', unit: '% of population', year: 2024, source: 'World Bank, World Development Indicators', short: 'Share of people living in towns and cities.', format: 'percent' },
  { id: 'internet', name: 'Internet users', unit: '% of population', year: 2023, source: 'ITU, Facts and Figures', short: 'Share of people who used the internet in the last three months.', format: 'percent' },
  { id: 'co2', name: 'CO2 emissions per capita', unit: 'tonnes per person', year: 2023, source: 'Global Carbon Budget 2024', short: 'Carbon dioxide from fossil fuels, per person.', format: 'tonnes' },
  { id: 'schooling', name: 'Mean years of schooling', unit: 'years', year: 2023, source: 'UNDP Human Development Report', short: 'Average years of education completed by adults aged 25 and over.', format: 'years' },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const COUNTRIES = [
  {
    slug: 'united-states', name: 'United States', region: 'North America', capital: 'Washington, D.C.',
    flag: '🇺🇸', summary: 'The world’s largest economy and third most populous country, with high incomes, long lives and a heavily urban, service-based economy.',
    values: { population: 340.1, gdp: 29.18, gdpPerCapita: 85800, lifeExpectancy: 78.4, unemployment: 4.0, medianAge: 38.5, urban: 83, internet: 92, co2: 13.8, schooling: 13.6 },
    popSeries: [320.7, 323.1, 325.1, 327.2, 328.3, 331.5, 332.2, 333.9, 336.4, 340.1],
    gdpSeries: [18.2, 18.7, 19.5, 20.5, 21.4, 21.1, 23.3, 25.7, 27.4, 29.2],
  },
  {
    slug: 'china', name: 'China', region: 'East Asia', capital: 'Beijing',
    flag: '🇨🇳', summary: 'The world’s second largest economy and second most populous country. Its population has levelled off while incomes have risen fast for four decades.',
    values: { population: 1411.7, gdp: 18.74, gdpPerCapita: 13300, lifeExpectancy: 78.6, unemployment: 5.1, medianAge: 39.7, urban: 66, internet: 78, co2: 8.0, schooling: 8.2 },
    popSeries: [1393, 1400, 1407, 1412, 1414, 1411, 1412, 1412, 1411, 1412],
    gdpSeries: [11.1, 11.2, 12.3, 13.9, 14.3, 14.7, 17.8, 18.0, 17.8, 18.7],
  },
  {
    slug: 'india', name: 'India', region: 'South Asia', capital: 'New Delhi',
    flag: '🇮🇳', summary: 'The world’s most populous country since 2023, with a young median age of under 29 and one of the fastest-growing large economies.',
    values: { population: 1450.9, gdp: 3.91, gdpPerCapita: 2700, lifeExpectancy: 67.7, unemployment: 4.9, medianAge: 28.6, urban: 36, internet: 46, co2: 2.0, schooling: 6.7 },
    popSeries: [1322, 1339, 1356, 1373, 1390, 1406, 1412, 1425, 1438, 1451],
    gdpSeries: [2.1, 2.3, 2.7, 2.7, 2.8, 2.7, 3.2, 3.4, 3.6, 3.9],
  },
  {
    slug: 'indonesia', name: 'Indonesia', region: 'Southeast Asia', capital: 'Jakarta',
    flag: '🇮🇩', summary: 'The world’s fourth most populous country and largest island nation, spread across more than 17,000 islands.',
    values: { population: 283.5, gdp: 1.40, gdpPerCapita: 4900, lifeExpectancy: 71.5, unemployment: 4.9, medianAge: 30.6, urban: 58, internet: 67, co2: 2.5, schooling: 8.6 },
    popSeries: [258.2, 261.6, 264.9, 268.1, 271.3, 274.4, 276.4, 279.4, 282.5, 283.5],
    gdpSeries: [0.86, 0.93, 1.02, 1.04, 1.12, 1.06, 1.19, 1.32, 1.37, 1.40],
  },
  {
    slug: 'nigeria', name: 'Nigeria', region: 'West Africa', capital: 'Abuja',
    flag: '🇳🇬', summary: 'Africa’s most populous country, with a median age under 19 — one of the youngest populations on Earth — and a fast-growing, youthful workforce.',
    values: { population: 232.7, gdp: 0.19, gdpPerCapita: 820, lifeExpectancy: 53.8, unemployment: 5.4, medianAge: 18.6, urban: 54, internet: 36, co2: 0.6, schooling: 6.6 },
    popSeries: [181.1, 185.7, 190.9, 196.0, 201.1, 206.1, 211.4, 218.5, 223.8, 232.7],
    gdpSeries: [0.49, 0.40, 0.38, 0.40, 0.45, 0.43, 0.44, 0.47, 0.36, 0.19],
  },
  {
    slug: 'brazil', name: 'Brazil', region: 'South America', capital: 'Brasília',
    flag: '🇧🇷', summary: 'South America’s largest country by area and population, with a largely urban population and a big agricultural and energy sector.',
    values: { population: 216.4, gdp: 2.17, gdpPerCapita: 10200, lifeExpectancy: 76.3, unemployment: 6.6, medianAge: 34.0, urban: 87, internet: 84, co2: 2.2, schooling: 8.3 },
    popSeries: [204.5, 206.2, 207.8, 209.3, 210.7, 213.2, 214.3, 215.3, 216.4, 217.6],
    gdpSeries: [1.8, 1.8, 2.1, 1.9, 1.9, 1.5, 1.7, 2.0, 2.2, 2.2],
  },
  {
    slug: 'japan', name: 'Japan', region: 'East Asia', capital: 'Tokyo',
    flag: '🇯🇵', summary: 'The world’s oldest large population — median age near 50 — and the highest life expectancy of any major country, at 84 years.',
    values: { population: 123.8, gdp: 4.03, gdpPerCapita: 32500, lifeExpectancy: 84.0, unemployment: 2.5, medianAge: 49.5, urban: 92, internet: 84, co2: 8.5, schooling: 13.0 },
    popSeries: [127.1, 126.9, 126.7, 126.5, 126.3, 125.8, 125.7, 125.1, 124.5, 123.8],
    gdpSeries: [4.4, 5.0, 4.9, 5.0, 5.1, 5.1, 5.0, 4.3, 4.2, 4.0],
  },
  {
    slug: 'germany', name: 'Germany', region: 'Western Europe', capital: 'Berlin',
    flag: '🇩🇪', summary: 'Europe’s largest economy, built on manufacturing and exports, with a shrinking native-born population offset by immigration.',
    values: { population: 84.6, gdp: 4.66, gdpPerCapita: 55100, lifeExpectancy: 81.7, unemployment: 3.4, medianAge: 46.8, urban: 78, internet: 93, co2: 7.3, schooling: 14.3 },
    popSeries: [81.7, 82.3, 82.7, 83.0, 83.2, 83.2, 83.2, 84.1, 84.5, 84.6],
    gdpSeries: [3.4, 3.5, 3.7, 4.0, 3.9, 3.9, 4.3, 4.1, 4.5, 4.7],
  },
  {
    slug: 'united-kingdom', name: 'United Kingdom', region: 'Northern Europe', capital: 'London',
    flag: '🇬🇧', summary: 'A services-led economy centred on London, with near-universal internet use and one of the world’s most urbanised populations.',
    values: { population: 69.2, gdp: 3.64, gdpPerCapita: 52600, lifeExpectancy: 81.3, unemployment: 4.3, medianAge: 40.6, urban: 84, internet: 97, co2: 5.0, schooling: 13.3 },
    popSeries: [65.1, 65.6, 66.1, 66.5, 66.8, 67.1, 67.3, 67.8, 68.7, 69.2],
    gdpSeries: [2.9, 2.7, 2.7, 2.9, 2.9, 2.7, 3.1, 3.1, 3.3, 3.6],
  },
  {
    slug: 'france', name: 'France', region: 'Western Europe', capital: 'Paris',
    flag: '🇫🇷', summary: 'Western Europe’s second largest economy, with high life expectancy, strong public services and a large agricultural sector.',
    values: { population: 68.4, gdp: 3.16, gdpPerCapita: 46200, lifeExpectancy: 83.3, unemployment: 7.4, medianAge: 42.8, urban: 82, internet: 94, co2: 4.5, schooling: 12.3 },
    popSeries: [66.8, 67.1, 67.4, 67.7, 67.9, 68.0, 68.1, 68.2, 68.3, 68.4],
    gdpSeries: [2.4, 2.5, 2.6, 2.8, 2.7, 2.6, 3.0, 2.8, 3.0, 3.2],
  },
  {
    slug: 'canada', name: 'Canada', region: 'North America', capital: 'Ottawa',
    flag: '🇨🇦', summary: 'The world’s second largest country by land, with a small population spread across a huge area and one of the highest immigration rates.',
    values: { population: 40.0, gdp: 2.24, gdpPerCapita: 56100, lifeExpectancy: 82.6, unemployment: 6.4, medianAge: 41.9, urban: 82, internet: 94, co2: 14.3, schooling: 13.7 },
    popSeries: [35.7, 36.1, 36.5, 37.0, 37.6, 38.0, 38.2, 38.9, 39.6, 40.0],
    gdpSeries: [1.6, 1.5, 1.7, 1.7, 1.7, 1.6, 2.0, 2.2, 2.1, 2.2],
  },
  {
    slug: 'australia', name: 'Australia', region: 'Oceania', capital: 'Canberra',
    flag: '🇦🇺', summary: 'A high-income island continent where most people live in a handful of coastal cities, with long lives and the highest CO2 per person in this set.',
    values: { population: 27.0, gdp: 1.73, gdpPerCapita: 64700, lifeExpectancy: 83.9, unemployment: 4.0, medianAge: 38.0, urban: 86, internet: 95, co2: 15.2, schooling: 12.8 },
    popSeries: [23.8, 24.2, 24.6, 25.0, 25.4, 25.7, 25.7, 26.0, 26.5, 27.0],
    gdpSeries: [1.4, 1.2, 1.4, 1.4, 1.4, 1.3, 1.6, 1.7, 1.7, 1.7],
  },
];

export const countryBySlug = (slug) => COUNTRIES.find((c) => c.slug === slug);
export const indicatorById = (id) => INDICATORS.find((i) => i.id === id);

export function formatValue(indicator, value) {
  if (value == null) return '—';
  switch (indicator.format) {
    case 'millions': return value >= 1000 ? `${(value / 1000).toFixed(2)} bn` : `${value.toFixed(1)} m`;
    case 'trillions': return `$${value.toFixed(2)} tn`;
    case 'dollars': return `$${Math.round(value).toLocaleString('en-US')}`;
    case 'years': return `${value.toFixed(1)} yrs`;
    case 'percent': return `${value.toFixed(1)}%`;
    case 'tonnes': return `${value.toFixed(1)} t`;
    default: return String(value);
  }
}

export function rankOf(country, indicatorId) {
  const sorted = [...COUNTRIES].sort((a, b) => b.values[indicatorId] - a.values[indicatorId]);
  return sorted.findIndex((c) => c.slug === country.slug) + 1;
}
