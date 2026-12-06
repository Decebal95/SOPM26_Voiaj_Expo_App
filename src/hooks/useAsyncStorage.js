import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useAsyncStorage(cheie, valoareInitiala) {
    const [valoare, setValoare] = useState(valoareInitiala);
    const [incarcat, setIncarcat] = useState(false);

    useEffect(() => {
        let activ = true;
        AsyncStorage.getItem(cheie)
            .then((salvat) => {
                if (!activ) return;
                if (salvat !== null) {
                    try {
                        setValoare(JSON.parse(salvat));
                    } catch {
                        // Păstrează valoarea inițială dacă JSON-ul e corupt
                    }
                }
                setIncarcat(true);
            })
            .catch(() => {
                if (activ) setIncarcat(true);
            });
        return () => {
            activ = false;
        };
    }, [cheie]);

    useEffect(() => {
        if (!incarcat) return;
        AsyncStorage.setItem(cheie, JSON.stringify(valoare)).catch(() => {});
    }, [cheie, valoare, incarcat]);

    return [valoare, setValoare];
}
