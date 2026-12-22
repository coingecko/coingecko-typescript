// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CategoriesAPI from './categories';
import { Categories, CategoryGetListResponse, CategoryGetParams, CategoryGetResponse } from './categories';
import * as CirculatingSupplyChartAPI from './circulating-supply-chart';
import {
  CirculatingSupplyChart,
  CirculatingSupplyChartGetParams,
  CirculatingSupplyChartGetRangeParams,
  CirculatingSupplyChartGetRangeResponse,
  CirculatingSupplyChartGetResponse,
} from './circulating-supply-chart';
import * as HistoryAPI from './history';
import { History, HistoryGetParams, HistoryGetResponse } from './history';
import * as ListAPI from './list';
import { List, ListGetNewResponse, ListGetParams, ListGetResponse } from './list';
import * as MarketChartAPI from './market-chart';
import {
  MarketChart,
  MarketChartGetParams,
  MarketChartGetRangeParams,
  MarketChartGetRangeResponse,
  MarketChartGetResponse,
} from './market-chart';
import * as MarketsAPI from './markets';
import { MarketGetParams, MarketGetResponse, Markets } from './markets';
import * as OhlcAPI from './ohlc';
import { Ohlc, OhlcGetParams, OhlcGetRangeParams, OhlcGetRangeResponse, OhlcGetResponse } from './ohlc';
import * as SupplyBreakdownAPI from './supply-breakdown';
import { SupplyBreakdown, SupplyBreakdownGetResponse } from './supply-breakdown';
import * as TickersAPI from './tickers';
import { TickerGetParams, TickerGetResponse, Tickers } from './tickers';
import * as TopGainersLosersAPI from './top-gainers-losers';
import {
  TopGainersLoserGetParams,
  TopGainersLoserGetResponse,
  TopGainersLosers,
  TopGainersLosersItem,
} from './top-gainers-losers';
import * as TotalSupplyChartAPI from './total-supply-chart';
import {
  TotalSupplyChart,
  TotalSupplyChartGetParams,
  TotalSupplyChartGetRangeParams,
  TotalSupplyChartGetRangeResponse,
  TotalSupplyChartGetResponse,
} from './total-supply-chart';
import * as ContractAPI from './contract/contract';
import { Contract, ContractGetParams, ContractGetResponse } from './contract/contract';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Coins extends APIResource {
  categories: CategoriesAPI.Categories = new CategoriesAPI.Categories(this._client);
  circulatingSupplyChart: CirculatingSupplyChartAPI.CirculatingSupplyChart =
    new CirculatingSupplyChartAPI.CirculatingSupplyChart(this._client);
  contract: ContractAPI.Contract = new ContractAPI.Contract(this._client);
  history: HistoryAPI.History = new HistoryAPI.History(this._client);
  list: ListAPI.List = new ListAPI.List(this._client);
  marketChart: MarketChartAPI.MarketChart = new MarketChartAPI.MarketChart(this._client);
  markets: MarketsAPI.Markets = new MarketsAPI.Markets(this._client);
  ohlc: OhlcAPI.Ohlc = new OhlcAPI.Ohlc(this._client);
  supplyBreakdown: SupplyBreakdownAPI.SupplyBreakdown = new SupplyBreakdownAPI.SupplyBreakdown(this._client);
  tickers: TickersAPI.Tickers = new TickersAPI.Tickers(this._client);
  topGainersLosers: TopGainersLosersAPI.TopGainersLosers = new TopGainersLosersAPI.TopGainersLosers(
    this._client,
  );
  totalSupplyChart: TotalSupplyChartAPI.TotalSupplyChart = new TotalSupplyChartAPI.TotalSupplyChart(
    this._client,
  );

  /**
   * To query all the metadata (image, websites, socials, description, contract
   * address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin
   * based on a particular coin ID
   */
  getID(
    id: string,
    query: CoinGetIDParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CoinGetIDResponse> {
    return this._client.get(path`/coins/${id}`, { query, ...options });
  }

  /**
   * To query all the supported coins based on various filters across categories,
   * exchanges and market metrics
   */
  getMegafilter(
    query: CoinGetMegafilterParams,
    options?: RequestOptions,
  ): APIPromise<CoinGetMegafilterResponse> {
    return this._client.get('/coins/megafilter', { query, ...options });
  }
}

export interface CoinGetIDResponse {
  /**
   * Coin ID
   */
  id: string;

  /**
   * Additional notices
   */
  additional_notices: Array<string>;

  /**
   * Coin asset platform ID
   */
  asset_platform_id: string | null;

  /**
   * Blockchain block time in minutes
   */
  block_time_in_minutes: number;

  /**
   * Coin categories
   */
  categories: Array<string>;

  /**
   * Country of origin
   */
  country_origin: string;

  /**
   * Coin description
   */
  description: { [key: string]: string };

  /**
   * Detailed coin asset platform and contract address
   */
  detail_platforms: { [key: string]: CoinGetIDResponse.DetailPlatforms };

  /**
   * Genesis date
   */
  genesis_date: string | null;

  /**
   * Whether detailed supply breakdown data is available via /coins/supply_breakdown
   */
  has_supply_breakdown: boolean;

  /**
   * Blockchain hashing algorithm
   */
  hashing_algorithm: string | null;

  /**
   * Coin image URL
   */
  image: CoinGetIDResponse.Image;

  /**
   * Last updated timestamp
   */
  last_updated: string;

  /**
   * Links
   */
  links: CoinGetIDResponse.Links;

  /**
   * Market cap rank
   */
  market_cap_rank: number | null;

  /**
   * Market cap rank including rehypothecated tokens
   */
  market_cap_rank_with_rehypothecated: number | null;

  /**
   * Coin name
   */
  name: string;

  /**
   * Coin asset platform and contract address
   */
  platforms: { [key: string]: string };

  /**
   * Preview listing coin
   */
  preview_listing: boolean;

  /**
   * Public notice
   */
  public_notice: string | null;

  /**
   * Sentiment votes down percentage
   */
  sentiment_votes_down_percentage: number | null;

  /**
   * Sentiment votes up percentage
   */
  sentiment_votes_up_percentage: number | null;

  /**
   * Status updates
   */
  status_updates: Array<CoinGetIDResponse.StatusUpdate>;

  /**
   * Coin symbol
   */
  symbol: string;

  /**
   * Number of users watching this coin in portfolio
   */
  watchlist_portfolio_users: number;

  /**
   * Coin web slug
   */
  web_slug: string;

  /**
   * Detailed coin categories
   */
  categories_details?: Array<CoinGetIDResponse.CategoriesDetail>;

  /**
   * ICO data
   */
  ico_data?: CoinGetIDResponse.IcoData | null;

  /**
   * Coin name localization
   */
  localization?: { [key: string]: string };

  /**
   * Market data
   */
  market_data?: CoinGetIDResponse.MarketData;

  /**
   * Tickers
   */
  tickers?: Array<CoinGetIDResponse.Ticker>;
}

export namespace CoinGetIDResponse {
  export interface DetailPlatforms {
    /**
     * Token contract address
     */
    contract_address?: string;

    /**
     * Token decimal place
     */
    decimal_place?: number | null;
  }

  /**
   * Coin image URL
   */
  export interface Image {
    large?: string;

    small?: string;

    thumb?: string;
  }

  /**
   * Links
   */
  export interface Links {
    /**
     * Announcement URL
     */
    announcement_url?: Array<string>;

    /**
     * Bitcointalk thread identifier
     */
    bitcointalk_thread_identifier?: number | null;

    /**
     * Block explorer URL
     */
    blockchain_site?: Array<string>;

    /**
     * Chat URL
     */
    chat_url?: Array<string>;

    /**
     * Facebook username
     */
    facebook_username?: string;

    /**
     * Website URL
     */
    homepage?: Array<string>;

    /**
     * Official forum URL
     */
    official_forum_url?: Array<string>;

    /**
     * Repository URL
     */
    repos_url?: Links.ReposURL;

    /**
     * Snapshot URL
     */
    snapshot_url?: string | null;

    /**
     * Subreddit URL
     */
    subreddit_url?: string;

    /**
     * Telegram channel identifier
     */
    telegram_channel_identifier?: string;

    /**
     * Twitter handle
     */
    twitter_screen_name?: string;

    /**
     * Whitepaper URL
     */
    whitepaper?: string;
  }

  export namespace Links {
    /**
     * Repository URL
     */
    export interface ReposURL {
      /**
       * Bitbucket repository URL
       */
      bitbucket?: Array<string>;

      /**
       * GitHub repository URL
       */
      github?: Array<string>;
    }
  }

  export interface StatusUpdate {
    /**
     * Status update category
     */
    category?: string;

    /**
     * Status update creation time
     */
    created_at?: string;

    /**
     * Status update description
     */
    description?: string;

    /**
     * Status update user
     */
    user?: string;

    /**
     * Status update user title
     */
    user_title?: string;
  }

  export interface CategoriesDetail {
    /**
     * Category ID
     */
    id?: string;

    /**
     * Category name
     */
    name?: string;
  }

  /**
   * ICO data
   */
  export interface IcoData {
    /**
     * Accepting currencies
     */
    accepting_currencies?: string;

    /**
     * Amount for sale
     */
    amount_for_sale?: number;

    /**
     * Base pre-sale amount
     */
    base_pre_sale_amount?: number;

    /**
     * Base public sale amount
     */
    base_public_sale_amount?: number;

    /**
     * Bounty detail URL
     */
    bounty_detail_url?: string;

    /**
     * Country of origin
     */
    country_origin?: string;

    /**
     * Detailed description
     */
    description?: string;

    /**
     * Hardcap amount
     */
    hardcap_amount?: number;

    /**
     * Hardcap currency
     */
    hardcap_currency?: string;

    /**
     * ICO end date
     */
    ico_end_date?: string;

    /**
     * ICO start date
     */
    ico_start_date?: string;

    /**
     * KYC required
     */
    kyc_required?: boolean;

    /**
     * ICO related links
     */
    links?: { [key: string]: string };

    /**
     * Pre-sale available
     */
    pre_sale_available?: boolean;

    /**
     * Pre-sale end date
     */
    pre_sale_end_date?: string;

    /**
     * Pre-sale ended
     */
    pre_sale_ended?: boolean;

    /**
     * Pre-sale start date
     */
    pre_sale_start_date?: string;

    /**
     * Quote pre-sale amount
     */
    quote_pre_sale_amount?: number;

    /**
     * Quote pre-sale currency
     */
    quote_pre_sale_currency?: string;

    /**
     * Quote public sale amount
     */
    quote_public_sale_amount?: number;

    /**
     * Quote public sale currency
     */
    quote_public_sale_currency?: string;

    /**
     * Short description
     */
    short_desc?: string;

    /**
     * Softcap amount
     */
    softcap_amount?: number;

    /**
     * Softcap currency
     */
    softcap_currency?: string;

    /**
     * Total raised amount
     */
    total_raised?: number;

    /**
     * Total raised currency
     */
    total_raised_currency?: string;

    /**
     * Whitelist available
     */
    whitelist_available?: boolean;

    /**
     * Whitelist end date
     */
    whitelist_end_date?: string;

    /**
     * Whitelist start date
     */
    whitelist_start_date?: string;

    /**
     * Whitelist URL
     */
    whitelist_url?: string;
  }

  /**
   * Market data
   */
  export interface MarketData {
    /**
     * All-time high in target currency
     */
    ath?: { [key: string]: number };

    /**
     * All-time high change percentage
     */
    ath_change_percentage?: { [key: string]: number };

    /**
     * All-time high date
     */
    ath_date?: { [key: string]: string };

    /**
     * All-time low in target currency
     */
    atl?: { [key: string]: number };

    /**
     * All-time low change percentage
     */
    atl_change_percentage?: { [key: string]: number };

    /**
     * All-time low date
     */
    atl_date?: { [key: string]: string };

    /**
     * Circulating supply
     */
    circulating_supply?: number;

    /**
     * Current price in target currency
     */
    current_price?: { [key: string]: number };

    /**
     * FDV to TVL ratio
     */
    fdv_to_tvl_ratio?: number | null;

    /**
     * Fully diluted valuation in target currency
     */
    fully_diluted_valuation?: { [key: string]: number };

    /**
     * 24h price high in target currency
     */
    high_24h?: { [key: string]: number };

    /**
     * Market data last updated timestamp
     */
    last_updated?: string;

    /**
     * 24h price low in target currency
     */
    low_24h?: { [key: string]: number };

    /**
     * Market cap in target currency
     */
    market_cap?: { [key: string]: number };

    /**
     * 24h market cap change in target currency
     */
    market_cap_change_24h?: number;

    /**
     * 24h market cap change in target currency
     */
    market_cap_change_24h_in_currency?: { [key: string]: number };

    /**
     * 24h market cap change percentage
     */
    market_cap_change_percentage_24h?: number;

    /**
     * 24h market cap change percentage per currency
     */
    market_cap_change_percentage_24h_in_currency?: { [key: string]: number };

    /**
     * Market cap to FDV ratio
     */
    market_cap_fdv_ratio?: number;

    /**
     * Market cap rank
     */
    market_cap_rank?: number | null;

    /**
     * Market cap rank including rehypothecated tokens
     */
    market_cap_rank_with_rehypothecated?: number | null;

    /**
     * Max supply
     */
    max_supply?: number | null;

    /**
     * Max supply infinite
     */
    max_supply_infinite?: boolean;

    /**
     * Market cap to TVL ratio
     */
    mcap_to_tvl_ratio?: number | null;

    /**
     * Tokens outstanding in the market
     */
    outstanding_supply?: number | null;

    /**
     * Outstanding token value in USD
     */
    outstanding_token_value_usd?: number | null;

    /**
     * 24h price change in target currency
     */
    price_change_24h?: number;

    /**
     * 24h price change in target currency
     */
    price_change_24h_in_currency?: { [key: string]: number };

    /**
     * 14d price change percentage
     */
    price_change_percentage_14d?: number;

    /**
     * 14d price change percentage per currency
     */
    price_change_percentage_14d_in_currency?: { [key: string]: number };

    /**
     * 1h price change percentage per currency
     */
    price_change_percentage_1h_in_currency?: { [key: string]: number };

    /**
     * 1y price change percentage
     */
    price_change_percentage_1y?: number;

    /**
     * 1y price change percentage per currency
     */
    price_change_percentage_1y_in_currency?: { [key: string]: number };

    /**
     * 200d price change percentage
     */
    price_change_percentage_200d?: number;

    /**
     * 200d price change percentage per currency
     */
    price_change_percentage_200d_in_currency?: { [key: string]: number };

    /**
     * 24h price change percentage
     */
    price_change_percentage_24h?: number;

    /**
     * 24h price change percentage per currency
     */
    price_change_percentage_24h_in_currency?: { [key: string]: number };

    /**
     * 30d price change percentage
     */
    price_change_percentage_30d?: number;

    /**
     * 30d price change percentage per currency
     */
    price_change_percentage_30d_in_currency?: { [key: string]: number };

    /**
     * 60d price change percentage
     */
    price_change_percentage_60d?: number;

    /**
     * 60d price change percentage per currency
     */
    price_change_percentage_60d_in_currency?: { [key: string]: number };

    /**
     * 7d price change percentage
     */
    price_change_percentage_7d?: number;

    /**
     * 7d price change percentage per currency
     */
    price_change_percentage_7d_in_currency?: { [key: string]: number };

    /**
     * Return on investment
     */
    roi?: MarketData.Roi | null;

    /**
     * Sparkline 7-day price data
     */
    sparkline_7d?: Array<number>;

    /**
     * Total supply
     */
    total_supply?: number;

    /**
     * Total value locked
     */
    total_value_locked?: number | null;

    /**
     * Total trading volume in target currency
     */
    total_volume?: { [key: string]: number };
  }

  export namespace MarketData {
    /**
     * Return on investment
     */
    export interface Roi {
      /**
       * ROI currency
       */
      currency?: string;

      /**
       * ROI percentage
       */
      percentage?: number;

      /**
       * ROI multiplier
       */
      times?: number;
    }
  }

  export interface Ticker {
    /**
     * Ticker base currency
     */
    base?: string;

    /**
     * Ticker bid-ask spread percentage
     */
    bid_ask_spread_percentage?: number;

    /**
     * Ticker base currency coin ID
     */
    coin_id?: string;

    /**
     * Market cap in USD
     */
    coin_mcap_usd?: number;

    /**
     * Ticker converted last price
     */
    converted_last?: Ticker.ConvertedLast;

    /**
     * Ticker converted volume
     */
    converted_volume?: Ticker.ConvertedVolume;

    /**
     * Ticker anomaly
     */
    is_anomaly?: boolean;

    /**
     * Ticker stale
     */
    is_stale?: boolean;

    /**
     * Ticker last price
     */
    last?: number;

    /**
     * Ticker last fetch timestamp
     */
    last_fetch_at?: string;

    /**
     * Ticker last traded timestamp
     */
    last_traded_at?: string;

    /**
     * Ticker exchange
     */
    market?: Ticker.Market;

    /**
     * Ticker target currency
     */
    target?: string;

    /**
     * Ticker target currency coin ID
     */
    target_coin_id?: string;

    /**
     * Ticker timestamp
     */
    timestamp?: string;

    /**
     * Ticker token info URL
     */
    token_info_url?: string | null;

    /**
     * Ticker trade URL
     */
    trade_url?: string;

    /**
     * Ticker trust score
     */
    trust_score?: string | null;

    /**
     * Ticker volume
     */
    volume?: number;
  }

  export namespace Ticker {
    /**
     * Ticker converted last price
     */
    export interface ConvertedLast {
      btc?: number;

      eth?: number;

      usd?: number;
    }

    /**
     * Ticker converted volume
     */
    export interface ConvertedVolume {
      btc?: number;

      eth?: number;

      usd?: number;
    }

    /**
     * Ticker exchange
     */
    export interface Market {
      /**
       * Exchange trading incentive
       */
      has_trading_incentive?: boolean;

      /**
       * Exchange identifier
       */
      identifier?: string;

      /**
       * Exchange name
       */
      name?: string;
    }
  }
}

export type CoinGetMegafilterResponse = Array<CoinGetMegafilterResponse.CoinGetMegafilterResponseItem>;

export namespace CoinGetMegafilterResponse {
  export interface CoinGetMegafilterResponseItem {
    /**
     * Coin ID
     */
    id: string;

    /**
     * All-time high price in target currency
     */
    ath: number | null;

    /**
     * All-time high change percentage
     */
    ath_change_percentage: number | null;

    /**
     * All-time high date
     */
    ath_date: string | null;

    /**
     * All-time low price in target currency
     */
    atl: number | null;

    /**
     * All-time low change percentage
     */
    atl_change_percentage: number | null;

    /**
     * All-time low date
     */
    atl_date: string | null;

    /**
     * Circulating supply
     */
    circulating_supply: number | null;

    /**
     * Current price in target currency
     */
    current_price: number | null;

    /**
     * Fully diluted valuation in target currency
     */
    fully_diluted_valuation: number | null;

    /**
     * 24-hour price high in target currency
     */
    high_24h: number | null;

    /**
     * Coin image URL
     */
    image: string;

    /**
     * Last updated timestamp
     */
    last_updated: string;

    /**
     * 24-hour price low in target currency
     */
    low_24h: number | null;

    /**
     * Market cap in target currency
     */
    market_cap: number | null;

    /**
     * 24-hour market cap change in target currency
     */
    market_cap_change_24h: number | null;

    /**
     * 24-hour market cap change percentage
     */
    market_cap_change_percentage_24h: number | null;

    /**
     * Market cap to fully diluted valuation ratio
     */
    market_cap_fdv_ratio: number | null;

    /**
     * Market cap rank
     */
    market_cap_rank: number | null;

    /**
     * Max supply
     */
    max_supply: number | null;

    /**
     * Coin name
     */
    name: string;

    /**
     * 24-hour price change in target currency
     */
    price_change_24h: number | null;

    /**
     * 24-hour price change percentage
     */
    price_change_percentage_24h: number | null;

    /**
     * Return on investment data
     */
    roi: CoinGetMegafilterResponseItem.Roi | null;

    /**
     * Coin symbol
     */
    symbol: string;

    /**
     * Total supply
     */
    total_supply: number | null;

    /**
     * Total trading volume in target currency
     */
    total_volume: number | null;

    /**
     * Market cap rank including rehypothecated tokens
     */
    market_cap_rank_with_rehypothecated?: number | null;

    /**
     * 14-day price change percentage in target currency
     */
    price_change_percentage_14d_in_currency?: number | null;

    /**
     * 1-hour price change percentage in target currency
     */
    price_change_percentage_1h_in_currency?: number | null;

    /**
     * 1-year price change percentage in target currency
     */
    price_change_percentage_1y_in_currency?: number | null;

    /**
     * 200-day price change percentage in target currency
     */
    price_change_percentage_200d_in_currency?: number | null;

    /**
     * 24-hour price change percentage in target currency
     */
    price_change_percentage_24h_in_currency?: number | null;

    /**
     * 30-day price change percentage in target currency
     */
    price_change_percentage_30d_in_currency?: number | null;

    /**
     * 7-day price change percentage in target currency
     */
    price_change_percentage_7d_in_currency?: number | null;

    /**
     * Sparkline price data for the last 7 days
     */
    sparkline_in_7d?: CoinGetMegafilterResponseItem.SparklineIn7d;
  }

  export namespace CoinGetMegafilterResponseItem {
    /**
     * Return on investment data
     */
    export interface Roi {
      /**
       * ROI currency
       */
      currency?: string;

      /**
       * ROI percentage
       */
      percentage?: number;

      /**
       * ROI multiplier
       */
      times?: number;
    }

    /**
     * Sparkline price data for the last 7 days
     */
    export interface SparklineIn7d {
      /**
       * Array of price values
       */
      price?: Array<number>;
    }
  }
}

export interface CoinGetIDParams {
  /**
   * Include community data. Deprecated: has no effect as of 28 August 2026; the
   * `community_data` object is no longer returned.
   */
  community_data?: boolean;

  /**
   * Include developer data. Deprecated: has no effect as of 28 August 2026; the
   * `developer_data` object is no longer returned.
   */
  developer_data?: boolean;

  /**
   * Set to `symbol` to display DEX pair base and target as symbols. Default:
   * `contract_address`
   */
  dex_pair_format?: 'contract_address' | 'symbol';

  /**
   * Include categories details. Default: false
   */
  include_categories_details?: boolean;

  /**
   * Include all localized languages in the response. Default: true
   */
  localization?: boolean;

  /**
   * Include market data. Default: true
   */
  market_data?: boolean;

  /**
   * Include sparkline 7-day data. Default: false
   */
  sparkline?: boolean;

  /**
   * Include tickers data. Default: true
   */
  tickers?: boolean;
}

export interface CoinGetMegafilterParams {
  /**
   * Target currency of coins and market data. \*refers to
   * [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies)
   */
  vs_currency: string;

  /**
   * Filter based on asset platform ID. \*refers to
   * [`/asset_platforms`](/reference/asset-platforms-list)
   */
  asset_platform_id?: string;

  /**
   * Filter based on coins' category. \*refers to
   * [`/coins/categories/list`](/reference/coins-categories-list)
   */
  category?: string;

  /**
   * Filter based on exchange ID. \*refers to
   * [`/exchanges/list`](/reference/exchanges-list)
   */
  exchange_id?: string;

  /**
   * Maximum fully diluted valuation in USD
   */
  fdv_usd_max?: number;

  /**
   * Minimum fully diluted valuation in USD
   */
  fdv_usd_min?: number;

  /**
   * Include rehypothecated tokens in results. When true, returns
   * `market_cap_rank_with_rehypothecated` field. Default: false
   */
  include_rehypothecated?: boolean;

  /**
   * Language background. Default: en
   */
  locale?:
    | 'ar'
    | 'bg'
    | 'cs'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'es'
    | 'fi'
    | 'fr'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lt'
    | 'nl'
    | 'no'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sv'
    | 'th'
    | 'tr'
    | 'uk'
    | 'vi'
    | 'zh'
    | 'zh-tw';

  /**
   * Maximum market cap to fully diluted valuation ratio Valid values: 0...1
   */
  market_cap_fdv_ratio_max?: number;

  /**
   * Minimum market cap to fully diluted valuation ratio Valid values: 0...1
   */
  market_cap_fdv_ratio_min?: number;

  /**
   * Maximum market cap in USD
   */
  market_cap_usd_max?: number;

  /**
   * Minimum market cap in USD
   */
  market_cap_usd_min?: number;

  /**
   * Sort result by field. Default: market_cap_desc
   */
  order?:
    | 'market_cap_desc'
    | 'market_cap_asc'
    | 'volume_desc'
    | 'volume_asc'
    | 'fdv_desc'
    | 'fdv_asc'
    | 'market_cap_fdv_ratio_desc'
    | 'market_cap_fdv_ratio_asc'
    | 'price_desc'
    | 'price_asc'
    | 'price_change_percentage_1h_desc'
    | 'price_change_percentage_1h_asc'
    | 'price_change_percentage_24h_desc'
    | 'price_change_percentage_24h_asc'
    | 'price_change_percentage_7d_desc'
    | 'price_change_percentage_7d_asc'
    | 'price_change_percentage_14d_desc'
    | 'price_change_percentage_14d_asc'
    | 'price_change_percentage_30d_desc'
    | 'price_change_percentage_30d_asc';

  /**
   * Page through results. Default: 1
   */
  page?: number;

  /**
   * Decimal places for currency price value
   */
  precision?:
    | 'full'
    | '0'
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10'
    | '11'
    | '12'
    | '13'
    | '14'
    | '15'
    | '16'
    | '17'
    | '18';

  /**
   * Include price change percentage timeframe, comma-separated if querying more than
   * 1 timeframe. Valid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y`
   */
  price_change_percentage?: string;

  /**
   * Timeframe for `price_change_percentage_min` and `price_change_percentage_max`.
   * Required when either is set. Only used for filtering. To return price change
   * fields, use `price_change_percentage`.
   */
  price_change_percentage_duration?: '1h' | '24h' | '7d' | '14d' | '30d';

  /**
   * Maximum price change percentage in USD
   */
  price_change_percentage_max?: number;

  /**
   * Minimum price change percentage in USD
   */
  price_change_percentage_min?: number;

  /**
   * Maximum price in USD
   */
  price_usd_max?: number;

  /**
   * Minimum price in USD
   */
  price_usd_min?: number;

  /**
   * Include sparkline 7-day data. Default: false
   */
  sparkline?: boolean;

  /**
   * Maximum 24hr trading volume in USD
   */
  volume_usd_max?: number;

  /**
   * Minimum 24hr trading volume in USD
   */
  volume_usd_min?: number;
}

Coins.Categories = Categories;
Coins.CirculatingSupplyChart = CirculatingSupplyChart;
Coins.Contract = Contract;
Coins.History = History;
Coins.List = List;
Coins.MarketChart = MarketChart;
Coins.Markets = Markets;
Coins.Ohlc = Ohlc;
Coins.SupplyBreakdown = SupplyBreakdown;
Coins.Tickers = Tickers;
Coins.TopGainersLosers = TopGainersLosers;
Coins.TotalSupplyChart = TotalSupplyChart;

export declare namespace Coins {
  export {
    type CoinGetIDResponse as CoinGetIDResponse,
    type CoinGetMegafilterResponse as CoinGetMegafilterResponse,
    type CoinGetIDParams as CoinGetIDParams,
    type CoinGetMegafilterParams as CoinGetMegafilterParams,
  };

  export {
    Categories as Categories,
    type CategoryGetResponse as CategoryGetResponse,
    type CategoryGetListResponse as CategoryGetListResponse,
    type CategoryGetParams as CategoryGetParams,
  };

  export {
    CirculatingSupplyChart as CirculatingSupplyChart,
    type CirculatingSupplyChartGetResponse as CirculatingSupplyChartGetResponse,
    type CirculatingSupplyChartGetRangeResponse as CirculatingSupplyChartGetRangeResponse,
    type CirculatingSupplyChartGetParams as CirculatingSupplyChartGetParams,
    type CirculatingSupplyChartGetRangeParams as CirculatingSupplyChartGetRangeParams,
  };

  export {
    Contract as Contract,
    type ContractGetResponse as ContractGetResponse,
    type ContractGetParams as ContractGetParams,
  };

  export {
    History as History,
    type HistoryGetResponse as HistoryGetResponse,
    type HistoryGetParams as HistoryGetParams,
  };

  export {
    List as List,
    type ListGetResponse as ListGetResponse,
    type ListGetNewResponse as ListGetNewResponse,
    type ListGetParams as ListGetParams,
  };

  export {
    MarketChart as MarketChart,
    type MarketChartGetResponse as MarketChartGetResponse,
    type MarketChartGetRangeResponse as MarketChartGetRangeResponse,
    type MarketChartGetParams as MarketChartGetParams,
    type MarketChartGetRangeParams as MarketChartGetRangeParams,
  };

  export {
    Markets as Markets,
    type MarketGetResponse as MarketGetResponse,
    type MarketGetParams as MarketGetParams,
  };

  export {
    Ohlc as Ohlc,
    type OhlcGetResponse as OhlcGetResponse,
    type OhlcGetRangeResponse as OhlcGetRangeResponse,
    type OhlcGetParams as OhlcGetParams,
    type OhlcGetRangeParams as OhlcGetRangeParams,
  };

  export {
    SupplyBreakdown as SupplyBreakdown,
    type SupplyBreakdownGetResponse as SupplyBreakdownGetResponse,
  };

  export {
    Tickers as Tickers,
    type TickerGetResponse as TickerGetResponse,
    type TickerGetParams as TickerGetParams,
  };

  export {
    TopGainersLosers as TopGainersLosers,
    type TopGainersLosersItem as TopGainersLosersItem,
    type TopGainersLoserGetResponse as TopGainersLoserGetResponse,
    type TopGainersLoserGetParams as TopGainersLoserGetParams,
  };

  export {
    TotalSupplyChart as TotalSupplyChart,
    type TotalSupplyChartGetResponse as TotalSupplyChartGetResponse,
    type TotalSupplyChartGetRangeResponse as TotalSupplyChartGetRangeResponse,
    type TotalSupplyChartGetParams as TotalSupplyChartGetParams,
    type TotalSupplyChartGetRangeParams as TotalSupplyChartGetRangeParams,
  };
}
