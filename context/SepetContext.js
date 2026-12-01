import React, { createContext, useContext, useMemo, useState } from 'react';

const SepetContext = createContext(null);

export function SepetProvider({ children }) {
  const [sepet, setSepet] = useState([]);

  function sepeteEkle(urun) {
    setSepet((onceki) => {
      const varMi = onceki.some((item) => item.id === urun.id);
      if (varMi) {
        return onceki.map((item) =>
          item.id === urun.id ? { ...item, adet: item.adet + 1 } : item
        );
      }
      return [...onceki, { ...urun, adet: 1 }];
    });
  }

  function urunSil(id) {
    setSepet((onceki) => onceki.filter((item) => item.id !== id));
  }

  function adetArtir(id) {
    setSepet((onceki) =>
      onceki.map((item) =>
        item.id === id ? { ...item, adet: item.adet + 1 } : item
      )
    );
  }

  function adetAzalt(id) {
    setSepet((onceki) =>
      onceki.map((item) =>
        item.id === id ? { ...item, adet: Math.max(1, item.adet - 1) } : item
      )
    );
  }

  const toplamAdet = useMemo(
    () => sepet.reduce((toplam, item) => toplam + item.adet, 0),
    [sepet]
  );
  const toplamTutar = useMemo(
    () => sepet.reduce((toplam, item) => toplam + item.price * item.adet, 0),
    [sepet]
  );

  return (
    <SepetContext.Provider
      value={{ sepet, sepeteEkle, urunSil, adetArtir, adetAzalt, toplamAdet, toplamTutar }}
    >
      {children}
    </SepetContext.Provider>
  );
}

export function useSepet() {
  const context = useContext(SepetContext);
  if (context === null) {
    throw new Error('useSepet, SepetProvider içinde kullanılmalıdır.');
  }
  return context;
}
