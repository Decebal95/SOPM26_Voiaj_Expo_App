import { createContext, useCallback, useContext, useMemo } from "react";
import { useAsyncStorage } from "../hooks/useAsyncStorage";

const SalvateContext = createContext(null);

export function SalvateProvider({ children }) {
    const [salvate, setSalvate] = useAsyncStorage("voiaj:salvate", []);

    const esteSalvat = useCallback((id) => salvate.some((s) => s.id === id), [salvate]);

    const comuta = useCallback(
        (oferta) => {
            const exista = salvate.some((s) => s.id === oferta.id);
            setSalvate((curente) =>
                exista ? curente.filter((s) => s.id !== oferta.id) : [...curente, { ...oferta, salvatLa: Date.now() }]
            );
            return !exista;
        },
        [salvate, setSalvate]
    );

    const goleste = useCallback(() => setSalvate([]), [setSalvate]);

    const valoare = useMemo(() => ({ salvate, esteSalvat, comuta, goleste }), [salvate, esteSalvat, comuta, goleste]);

    return <SalvateContext.Provider value={valoare}>{children}</SalvateContext.Provider>;
}

export function useSalvate() {
    const context = useContext(SalvateContext);
    if (!context) throw new Error("useSalvate trebuie folosit în interiorul lui SalvateProvider.");
    return context;
}
