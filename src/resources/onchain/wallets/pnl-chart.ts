// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class PnlChart extends APIResource {
  /**
   * To query the daily realized PnL of a wallet address across networks
   */
  get(address: string, query: PnlChartGetParams, options?: RequestOptions): APIPromise<PnlChartGetResponse> {
    return this._client.get(path`/onchain/wallets/${address}/pnl_chart`, { query, ...options });
  }
}

export interface PnlChartGetResponse {
  data: PnlChartGetResponse.Data;
}

export namespace PnlChartGetResponse {
  export interface Data {
    /**
     * Wallet address
     */
    id: string;

    attributes: Data.Attributes;

    /**
     * Response type
     */
    type: string;
  }

  export namespace Data {
    export interface Attributes {
      /**
       * Daily realized PnL and trading activity, oldest first
       */
      buckets: Array<Attributes.Bucket>;

      /**
       * Last updated time, from the least recently updated requested network. Today's
       * bucket includes trades up to this time
       */
      last_updated_at: string;

      /**
       * Wallet address queried
       */
      wallet_address: string;
    }

    export namespace Attributes {
      export interface Bucket {
        /**
         * All-time realized PnL in USD up to and including this day, across the requested
         * networks
         */
        cumulative_realized_pnl_usd: string;

        /**
         * Realized PnL in USD from sells on this day, across the requested networks
         */
        realized_pnl_usd: string;

        /**
         * Start of the UTC day
         */
        timestamp: string;

        /**
         * Number of swaps (buys and sells) by the wallet on this day
         */
        trade_count: number;

        /**
         * Volume of those swaps in USD
         */
        volume_usd: string;
      }
    }
  }
}

export interface PnlChartGetParams {
  /**
   * Query PnL by networks, comma-separated if more than one. \*refers to
   * [supported networks](/reference/wallet-pnl-chart#supported-networks).
   */
  networks: string;

  /**
   * Data up to number of days ago, including today. Default value: 30 Valid values:
   * 1...365
   */
  days?: number;

  /**
   * Data interval. Default value: daily
   */
  interval?: 'daily';
}

export declare namespace PnlChart {
  export { type PnlChartGetResponse as PnlChartGetResponse, type PnlChartGetParams as PnlChartGetParams };
}
