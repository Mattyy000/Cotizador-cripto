import { useMemo } from "react";
import { useCryptoStore } from "../store";
import Spinner from "./Spinner";
export default function CryptoPriceDisplay() {
  const result = useCryptoStore((state) => state.result);
  const loading = useCryptoStore((state) => state.loading);
  const hasResult = useMemo(() => {
    const price = result?.PRICE;
    return price != null && price !== "";
  }, [result]);

  return (
    <div className="result-wrapper">
      {loading ? (
        <Spinner />
      ) : (
        hasResult && (
          <>
            <h2>Cotización</h2>
            <div className="result">
              <img
                src={`https://www.cryptocompare.com${result?.IMAGEURL}`}
                alt="Imagen Cipto Moneda"
              />
              <div>
                <p>
                  La cotizción es de: <span>{result.PRICE}</span>
                </p>
                <p>
                  Precio mas alto del dia: <span>{result.HIGHDAY}</span>
                </p>
                <p>
                  Precio mas bajo del dia: <span>{result.LOWDAY}</span>
                </p>
                <p>
                  Variación en las ultimas 24 Horas:{" "}
                  <span>{result.CHANGE24HOUR}</span>
                </p>
                <p>
                  Última actualización: <span>{result.LASTUPDATE}</span>
                </p>
              </div>
            </div>
          </>
        )
      )}
    </div>
  );
}
