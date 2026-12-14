const BASE_URL = 'https://api.coingecko.com/api/v3'

export const MARKETS_ENDPOINT = `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h`

export const getCoinDetailEndpoint = (id) =>
  `${BASE_URL}/coins/${encodeURIComponent(id)}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`