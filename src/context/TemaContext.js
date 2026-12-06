import { createContext, useContext, useMemo, useState } from "react";
import { useAsyncStorage } from "../hooks/useAsyncStorage";
import { TEME_PALETA } from "../theme";

export const TEME = ["zboruri", "cazari", "masini"];

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
    const [tema, setTema] = useAsyncStorage("voiaj:tab", "zboruri");
    const [destinatie, setDestinatie] = useState(null);

    const temaValida = TEME.includes(tema) ? tema : "zboruri";
    const paleta = TEME_PALETA[temaValida];

    const valoare = useMemo(
        () => ({ tema: temaValida, setTema, paleta, destinatie, setDestinatie }),
        [temaValida, setTema, paleta, destinatie]
    );

    return <TemaContext.Provider value={valoare}>{children}</TemaContext.Provider>;
}

export function useTema() {
    const context = useContext(TemaContext);
    if (!context) throw new Error("useTema trebuie folosit în interiorul lui TemaProvider.");
    return context;
}
