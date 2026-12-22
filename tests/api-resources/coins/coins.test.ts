// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Coingecko from '@coingecko/coingecko-typescript';

const client = new Coingecko({
  proAPIKey: 'My Pro API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource coins', () => {
  // Mock server tests are disabled
  test.skip('getID', async () => {
    const responsePromise = client.coins.getID('bitcoin');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getID: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.coins.getID(
        'bitcoin',
        {
          community_data: true,
          developer_data: true,
          dex_pair_format: 'contract_address',
          include_categories_details: true,
          localization: true,
          market_data: true,
          sparkline: true,
          tickers: true,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Coingecko.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('getMegafilter: only required params', async () => {
    const responsePromise = client.coins.getMegafilter({ vs_currency: 'vs_currency' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getMegafilter: required and optional params', async () => {
    const response = await client.coins.getMegafilter({
      vs_currency: 'vs_currency',
      asset_platform_id: 'asset_platform_id',
      category: 'category',
      exchange_id: 'exchange_id',
      fdv_usd_max: 0,
      fdv_usd_min: 0,
      include_rehypothecated: true,
      locale: 'ar',
      market_cap_fdv_ratio_max: 0,
      market_cap_fdv_ratio_min: 0,
      market_cap_usd_max: 0,
      market_cap_usd_min: 0,
      order: 'market_cap_desc',
      page: 0,
      precision: 'full',
      price_change_percentage: 'price_change_percentage',
      price_change_percentage_duration: '1h',
      price_change_percentage_max: 0,
      price_change_percentage_min: 0,
      price_usd_max: 0,
      price_usd_min: 0,
      sparkline: true,
      volume_usd_max: 0,
      volume_usd_min: 0,
    });
  });
});
