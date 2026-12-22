// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Coingecko from '@coingecko/coingecko-typescript';

const client = new Coingecko({
  proAPIKey: 'My Pro API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource derivatives', () => {
  // Mock server tests are disabled
  test.skip('get', async () => {
    const responsePromise = client.derivatives.get();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('get: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.derivatives.get(
        {
          coin_ids: 'coin_ids',
          contract_type: 'perpetual',
          exchange_ids: 'exchange_ids',
          order: 'open_interest_desc',
          page: 0,
          per_page: 0,
          rwa_ids: 'rwa_ids',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Coingecko.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('getLiquidationHeatmap: only required params', async () => {
    const responsePromise = client.derivatives.getLiquidationHeatmap({
      coin_id: 'bitcoin',
      exchange_id: 'binance_futures',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getLiquidationHeatmap: required and optional params', async () => {
    const response = await client.derivatives.getLiquidationHeatmap({
      coin_id: 'bitcoin',
      exchange_id: 'binance_futures',
      duration: '12h',
      model: 'a',
    });
  });

  // Mock server tests are disabled
  test.skip('getLiquidationMap: only required params', async () => {
    const responsePromise = client.derivatives.getLiquidationMap({
      coin_id: 'bitcoin',
      exchange_id: 'binance_futures',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getLiquidationMap: required and optional params', async () => {
    const response = await client.derivatives.getLiquidationMap({
      coin_id: 'bitcoin',
      exchange_id: 'binance_futures',
      duration: '12h',
      model: 'a',
    });
  });
});
