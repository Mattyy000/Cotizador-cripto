import axios from "axios";
import {
  CryptoCurrenciesResponseSchema,
  CryptoPriceSchema,
} from "../schema/crypto-schema";
export async function getCryptos() {
  const url =
    "https://min-api.cryptocompare.com/data/top/mktcap?limit=10&tsym=USD";

  const {
    data: { Data },
  } = await axios(url);

  const result = CryptoCurrenciesResponseSchema.safeParse(Data);
  if (result.success) {
    return result.data;
  }
}

export async function fetchCurrentCryptoPrice(pair: {
  criptoCurrency: string;
  currency: string;
}) {
  const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptoCurrency}&tsyms=${pair.currency}`;
  const {
    data: { DISPLAY },
  } = await axios(url);
  // console.log(DISPLAY[pair.criptoCurrency][pair.currency]);

  const result = CryptoPriceSchema.safeParse(
    DISPLAY[pair.criptoCurrency][pair.currency]
  );
  if (result.success) {
    return result.data;
  }
}
