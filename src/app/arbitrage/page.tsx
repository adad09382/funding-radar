import { getAllFundingRates } from "@/lib/exchanges";
import type { FundingRate } from "@/lib/types";
import { ArbitrageClient } from "./ArbitrageClient";

export const revalidate = 60;

// 排行只會用到每個幣種費率最低與最高的兩筆（瀏覽器端再併入 Binance / Bybit），
// 中間值不必序列化。排序與平手時的取捨需與 ArbitrageClient 的 buildArbitrageList 一致。
function onlyExtremes(rates: FundingRate[]): FundingRate[] {
  const bySymbol = new Map<string, FundingRate[]>();
  for (const r of rates) {
    const list = bySymbol.get(r.symbol) ?? [];
    list.push(r);
    bySymbol.set(r.symbol, list);
  }
  return [...bySymbol.values()].flatMap((list) => {
    const sorted = [...list].sort((a, b) => a.rate - b.rate);
    const keep = new Set([sorted[0], sorted[sorted.length - 1]]);
    return list.filter((r) => keep.has(r));
  });
}

export default async function ArbitragePage() {
  const rates = onlyExtremes(await getAllFundingRates());
  return <ArbitrageClient serverRates={rates} />;
}
