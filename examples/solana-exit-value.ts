#!/usr/bin/env -S npm run tsn -T

/**
 * What would a Solana wallet actually fetch if it sold everything now?
 *
 * Wallets value each token at its last trade. For long-tail tokens with thin
 * pools, selling pushes the price down as you go, so the real exit is lower.
 * This example prices each position on the way out from one onchain endpoint:
 *
 *   - /onchain/wallets/{address}/balances: holdings, value, and
 *     total_reserve_in_usd (liquidity across all of a token's pools)
 *
 * The exit estimate treats a token's combined liquidity as one 50/50
 * constant-product pool. Concentrated-liquidity pools are usually deeper near
 * the price than raw reserves suggest, so read it as a conservative estimate,
 * not a quote.
 *
 * Needs an API key on a plan that includes the wallet endpoints:
 *
 *   COINGECKO_PRO_API_KEY=... yarn tsn -T examples/solana-exit-value.ts <wallet>
 */

import Coingecko from '@coingecko/coingecko-typescript';

const SWAP_FEE = 0.003;

/** USD received for selling `valueUsd` into a 50/50 x·y=k pool holding `reserveUsd`. */
function exitUsd(valueUsd: number, reserveUsd: number): number {
  if (reserveUsd <= 0) return 0;
  const side = reserveUsd / 2;
  return ((side * valueUsd) / (side + valueUsd)) * (1 - SWAP_FEE);
}

function tier(lossShare: number): string {
  if (lossShare < 0.05) return 'liquid';
  if (lossShare < 0.5) return 'thin';
  return 'trapped';
}

const usd = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

async function main() {
  const wallet = process.argv[2];
  if (!wallet) throw new Error('Usage: yarn tsn -T examples/solana-exit-value.ts <solana-wallet-address>');

  const client = new Coingecko({
    proAPIKey: process.env['COINGECKO_PRO_API_KEY'],
    environment: 'pro',
  });

  const { data } = await client.onchain.wallets.balances.get(wallet, {
    networks: 'solana',
    sort: 'value_usd_desc',
    value_usd_min: 1,
  });

  const positions = data.attributes.balances
    .map((b) => {
      const value = Number(b.value_usd ?? 0);
      const reserve = Number(b.total_reserve_in_usd ?? 0);
      const exit = exitUsd(value, reserve);
      return { symbol: b.symbol, address: b.address, value, reserve, exit };
    })
    .filter((p) => p.value > 0);

  const shown = positions.reduce((s, p) => s + p.value, 0);
  const fetched = positions.reduce((s, p) => s + p.exit, 0);

  console.log(`Wallet ${wallet}\n`);
  console.log('Token        Shown          Liquidity      If sold now    Loss   Tier');
  for (const p of positions.slice(0, 15)) {
    const loss = 1 - p.exit / p.value;
    console.log(
      [
        p.symbol.slice(0, 10).padEnd(10),
        usd(p.value).padStart(13),
        usd(p.reserve).padStart(14),
        usd(p.exit).padStart(14),
        `${(loss * 100).toFixed(1)}%`.padStart(6),
        ` ${tier(loss)}`,
      ].join(' '),
    );
  }
  console.log(
    `\nShown ${usd(shown)}, fetched if sold now ${usd(fetched)} (−${((1 - fetched / shown) * 100).toFixed(
      1,
    )}%)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
