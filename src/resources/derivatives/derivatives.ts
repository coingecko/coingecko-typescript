// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ExchangesAPI from './exchanges';
import {
  ExchangeGetIDParams,
  ExchangeGetIDResponse,
  ExchangeGetListResponse,
  ExchangeGetParams,
  ExchangeGetResponse,
  Exchanges,
} from './exchanges';
import * as UnderlyingsAPI from './underlyings';
import {
  UnderlyingGetListParams,
  UnderlyingGetListResponse,
  UnderlyingGetParams,
  UnderlyingGetResponse,
  Underlyings,
} from './underlyings';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Derivatives extends APIResource {
  exchanges: ExchangesAPI.Exchanges = new ExchangesAPI.Exchanges(this._client);
  underlyings: UnderlyingsAPI.Underlyings = new UnderlyingsAPI.Underlyings(this._client);

  /**
   * To query all the tickers from derivatives exchanges on CoinGecko
   */
  get(
    query: DerivativeGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DerivativeGetResponse> {
    return this._client.get('/derivatives', { query, ...options });
  }

  /**
   * To query the estimated liquidation heatmap of a USDT perpetual contract, based
   * on its price and open interest
   */
  getLiquidationHeatmap(
    query: DerivativeGetLiquidationHeatmapParams,
    options?: RequestOptions,
  ): APIPromise<DerivativeGetLiquidationHeatmapResponse> {
    return this._client.get('/derivatives/liquidation_heatmap', { query, ...options });
  }

  /**
   * To query the estimated liquidation levels still open on a USDT perpetual
   * contract, by price, side and leverage
   */
  getLiquidationMap(
    query: DerivativeGetLiquidationMapParams,
    options?: RequestOptions,
  ): APIPromise<DerivativeGetLiquidationMapResponse> {
    return this._client.get('/derivatives/liquidation_map', { query, ...options });
  }
}

export type DerivativeGetResponse = Array<DerivativeGetResponse.DerivativeGetResponseItem>;

export namespace DerivativeGetResponse {
  export interface DerivativeGetResponseItem {
    /**
     * Difference of derivative price and index price
     */
    basis: number;

    /**
     * Derivative underlying asset coin ID
     */
    coin_id: string | null;

    /**
     * Derivative contract type
     */
    contract_type: string;

    /**
     * Derivative exchange ID
     */
    exchange_id: string;

    /**
     * Derivative expiry time in UNIX timestamp
     */
    expired_at: number | null;

    /**
     * Derivative funding rate
     */
    funding_rate: number;

    /**
     * Derivative underlying asset price
     */
    index: number;

    /**
     * Identifier of the derivative's underlying index
     */
    index_id: string;

    /**
     * Derivative last traded time in UNIX timestamp
     */
    last_traded_at: number;

    /**
     * Derivative market name
     */
    market: string;

    /**
     * Derivative open interest
     */
    open_interest: number;

    /**
     * Derivative ticker price
     */
    price: string;

    /**
     * Derivative ticker price percentage change in 24 hours
     */
    price_percentage_change_24h: number;

    /**
     * Derivative underlying asset RWA ID
     */
    rwa_id: string | null;

    /**
     * Derivative bid-ask spread
     */
    spread: number;

    /**
     * Derivative ticker symbol
     */
    symbol: string;

    /**
     * Derivative trading volume in 24 hours
     */
    volume_24h: number;
  }
}

export interface DerivativeGetLiquidationHeatmapResponse {
  /**
   * Price candles as [timestamp, open, high, low, close], one per column. timestamp
   * is the column's start time, UNIX timestamp in milliseconds
   */
  candles: Array<Array<number>>;

  /**
   * Coin ID
   */
  coin_id: string;

  /**
   * Time range
   */
  duration: '12h' | '24h' | '3d' | '7d' | '30d';

  /**
   * Derivatives exchange ID
   */
  exchange_id: string;

  /**
   * Width of each time column in milliseconds
   */
  interval_ms: number;

  /**
   * Liquidation model
   */
  model: 'a' | 'b';

  /**
   * Middle price of each price level in USDT, lowest first
   */
  price_levels: Array<number>;

  /**
   * Estimated liquidations as [from_ms, to_ms, price, value] runs: from_ms and to_ms
   * are when the run starts and ends, UNIX timestamps in milliseconds; price is one
   * of price_levels; value runs from 0 to 1 relative to the largest value. Each run
   * covers neighbouring columns where the value stays the same. Empty cells are left
   * out
   */
  runs: Array<Array<number>>;

  /**
   * Time the exchange data runs up to, UNIX timestamp in milliseconds
   */
  updated_at: number | null;
}

export interface DerivativeGetLiquidationMapResponse {
  /**
   * Coin ID
   */
  coin_id: string;

  /**
   * Last price of the contract on this exchange in USDT
   */
  current_price: number;

  /**
   * Time range
   */
  duration: '12h' | '24h' | '3d' | '7d' | '30d';

  /**
   * Derivatives exchange ID
   */
  exchange_id: string;

  /**
   * Estimated liquidation levels still open, highest price first
   */
  levels: Array<DerivativeGetLiquidationMapResponse.Level>;

  /**
   * Liquidation model
   */
  model: 'a' | 'b';

  /**
   * Time the exchange data runs up to, UNIX timestamp in milliseconds
   */
  updated_at: number | null;
}

export namespace DerivativeGetLiquidationMapResponse {
  export interface Level {
    /**
     * Assumed leverage
     */
    leverage: number;

    /**
     * Liquidation price in USDT
     */
    price: number;

    /**
     * Side that would be liquidated
     */
    side: 'long' | 'short';

    /**
     * Relative size from 0 to 1, on the same scale as the heatmap for the same
     * exchange, coin, model and duration
     */
    value: number;
  }
}

export interface DerivativeGetParams {
  /**
   * Coins' IDs, comma-separated if querying more than 1 coin. \*refers to
   * [`/coins/list`](/reference/coins-list)
   */
  coin_ids?: string;

  /**
   * Filter by contract type.
   */
  contract_type?: 'perpetual' | 'futures';

  /**
   * Derivatives exchanges' IDs, comma-separated if querying more than 1 exchange.
   * \*refers to
   * [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list)
   */
  exchange_ids?: string;

  /**
   * Sort result by field.
   */
  order?: 'open_interest_desc' | 'open_interest_asc' | 'volume_desc' | 'volume_asc';

  /**
   * Page through results. Default: 1
   */
  page?: number;

  /**
   * Total results per page. Default: 100 Valid values: 1...250
   */
  per_page?: number;

  /**
   * RWAs' IDs, comma-separated if querying more than 1 RWA. \*refers to
   * [`/rwas/list`](/reference/rwas-list)
   */
  rwa_ids?: string;
}

export interface DerivativeGetLiquidationHeatmapParams {
  /**
   * Coin ID.
   */
  coin_id: 'bitcoin' | 'ethereum' | 'solana' | 'binancecoin' | 'ripple';

  /**
   * Derivatives exchange ID.
   */
  exchange_id: 'binance_futures' | 'bybit' | 'gate_futures';

  /**
   * Time range. Default: 24h
   */
  duration?: '12h' | '24h' | '3d' | '7d' | '30d';

  /**
   * Liquidation model. Default: a
   */
  model?: 'a' | 'b';
}

export interface DerivativeGetLiquidationMapParams {
  /**
   * Coin ID.
   */
  coin_id: 'bitcoin' | 'ethereum' | 'solana' | 'binancecoin' | 'ripple';

  /**
   * Derivatives exchange ID.
   */
  exchange_id: 'binance_futures' | 'bybit' | 'gate_futures';

  /**
   * Time range. Default: 24h
   */
  duration?: '12h' | '24h' | '3d' | '7d' | '30d';

  /**
   * Liquidation model. Default: a
   */
  model?: 'a' | 'b';
}

Derivatives.Exchanges = Exchanges;
Derivatives.Underlyings = Underlyings;

export declare namespace Derivatives {
  export {
    type DerivativeGetResponse as DerivativeGetResponse,
    type DerivativeGetLiquidationHeatmapResponse as DerivativeGetLiquidationHeatmapResponse,
    type DerivativeGetLiquidationMapResponse as DerivativeGetLiquidationMapResponse,
    type DerivativeGetParams as DerivativeGetParams,
    type DerivativeGetLiquidationHeatmapParams as DerivativeGetLiquidationHeatmapParams,
    type DerivativeGetLiquidationMapParams as DerivativeGetLiquidationMapParams,
  };

  export {
    Exchanges as Exchanges,
    type ExchangeGetResponse as ExchangeGetResponse,
    type ExchangeGetIDResponse as ExchangeGetIDResponse,
    type ExchangeGetListResponse as ExchangeGetListResponse,
    type ExchangeGetParams as ExchangeGetParams,
    type ExchangeGetIDParams as ExchangeGetIDParams,
  };

  export {
    Underlyings as Underlyings,
    type UnderlyingGetResponse as UnderlyingGetResponse,
    type UnderlyingGetListResponse as UnderlyingGetListResponse,
    type UnderlyingGetParams as UnderlyingGetParams,
    type UnderlyingGetListParams as UnderlyingGetListParams,
  };
}
