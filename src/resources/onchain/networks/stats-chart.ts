// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class StatsChart extends APIResource {
  /**
   * To get the daily DEX volume, transactions, unique traders and active DEX count
   * based on the provided network
   */
  get(
    network: string,
    query: StatsChartGetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<StatsChartGetResponse> {
    return this._client.get(path`/onchain/networks/${network}/stats_chart`, { query, ...options });
  }
}

export interface StatsChartGetResponse {
  data: StatsChartGetResponse.Data;
}

export namespace StatsChartGetResponse {
  export interface Data {
    /**
     * Network ID
     */
    id: string;

    attributes: Data.Attributes;

    /**
     * Resource type
     */
    type: string;
  }

  export namespace Data {
    export interface Attributes {
      /**
       * Daily DEX stats, oldest first
       */
      buckets: Array<Attributes.Bucket>;

      /**
       * Last recomputed time of the latest daily bucket
       */
      last_updated_at: string;
    }

    export namespace Attributes {
      export interface Bucket {
        /**
         * Number of DEXes with at least one swap
         */
        active_dexes_count: number;

        /**
         * Start of the UTC day
         */
        timestamp: string;

        /**
         * Number of swaps (buys and sells)
         */
        tx_count: number;

        /**
         * Number of unique wallets that swapped
         */
        unique_traders: number;

        /**
         * DEX volume in USD
         */
        volume_usd: string;
      }
    }
  }
}

export interface StatsChartGetParams {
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

export declare namespace StatsChart {
  export {
    type StatsChartGetResponse as StatsChartGetResponse,
    type StatsChartGetParams as StatsChartGetParams,
  };
}
