import { getAllFundingRates } from "@/lib/exchanges";
import { RWA_ASSETS, RWA_EXCHANGES, getRWASymbol } from "@/lib/types";
import { RwaClient } from "./RwaClient";

export const revalidate = 60;

// 頁面只顯示 RWA_ASSETS，其餘幣種不必序列化到瀏覽器
const SHOWN = new Set(
  RWA_EXCHANGES.flatMap((ex) => RWA_ASSETS.map((a) => `${ex}:${getRWASymbol(a, ex)}`))
);

export default async function RwaPage() {
  const rates = (await getAllFundingRates()).filter((r) => SHOWN.has(`${r.exchange}:${r.symbol}`));
  return <RwaClient serverRates={rates} />;
}
