#!/usr/bin/env -S npm run tsn -T

/**
 * What would a Solana wallet actually fetch if it sold everything now?
 *
 * Wallets value each token at its last trade. For long-tail tokens with thin
 * pools, selling pushes the price down as you go, so the real exit is lower.
 * This example prices each position on the way out from two onchain endpoints:
 *
 *   - /onchain/wallets/{address}/balances: holdings, value, and
 *     total_reserve_in_usd (liquidity across all of a token's pools)
 *   - /onchain/networks/solana/tokens/{address}/top_holders: who holds more
 *     of the largest position and would reach the exit first
 *
 * The exit estimate treats a token's combined liquidity as one 50/50
 * constant-product pool. Concentrated-liquidity pools are usually deeper near
 * the price than raw reserves suggest, so read it as a conservative estimate,
 * not a quote.
 *
 * Needs an API key on a plan that includes the wallet and holder endpoints:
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

  // Exit queue: holders of the largest position who hold more than this wallet
  // can sell first and drain the pool before you get there.
  const largest = positions[0];
  if (!largest) return;
  const { data: holders } = await client.onchain.networks.tokens.topHolders.get(largest.address, {
    network: 'solana',
  });
  const ahead = holders.attributes.holders.filter(
    (h) => h.address !== wallet && Number(h.value) > largest.value,
  );
  const aheadUsd = ahead.reduce((s, h) => s + Number(h.value), 0);

  // Bigger holders sell into the pool first; this wallet sells into what's left.
  // Measured at today's price: the pool starts with `side` USD of each asset.
  // After the queue sells `aheadUsd` of tokens, the token side is side + aheadUsd
  // and the USD side is side² / (side + aheadUsd).
  const side = largest.reserve / 2;
  const usdLeft = side > 0 ? (side * side) / (side + aheadUsd) : 0;
  const afterQueue = ((usdLeft * largest.value) / (side + aheadUsd + largest.value)) * (1 - SWAP_FEE);

  console.log(`\nExit queue for ${largest.symbol}: ${ahead.length} top holders hold more than this wallet.`);
  console.log(
    `If they sell first, this position fetches ${usd(afterQueue)} of its ${usd(largest.value)} shown value.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
