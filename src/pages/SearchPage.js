import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import TabSwitcher from "../components/TabSwitcher";
import SearchForm from "../components/SearchForm";
import ResultList from "../components/ResultList";
import SurpriseBanner from "../components/SurpriseBanner";
import { IconZar } from "../components/Icons";
import { useTema } from "../context/TemaContext";
import { useCautare } from "../hooks/useCautare";
import { DESTINATII, ORIGINE, gasesteDestinatie } from "../data/destinatii";
import { dataAzi, dataLizibila } from "../utils/date";
import { valideaza } from "../utils/validare";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const TITLURI = {
    zboruri: ["Unde ", "zbori", " azi?"],
    cazari: ["Unde ", "dormi", " diseară?"],
    masini: ["Unde ", "conduci", " mâine?"]
};

const SUBTITLURI = {
    zboruri: "Zboruri din România spre orice oraș, comparate după preț, durată și escale.",
    cazari: "Hoteluri la mare, la munte sau în centrul orașului, cu prețul total pentru tot sejurul.",
    masini: "Mașini de închiriat la destinație, de la clasa mini la premium, cu prețul pe zi."
};

const CAMP_DESTINATIE = { zboruri: "catre", cazari: "oras", masini: "oras" };

const pauza = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function valoriInitiale() {
    const azi = dataAzi();
    return {
        zboruri: { din: ORIGINE.oras, catre: "", data: azi },
        cazari: { oras: "", nopti: "2", data: azi },
        masini: { oras: "", zile: "3", data: azi }
    };
}

export default function SearchPage() {
    const { tema: tab, setTema: setTab, paleta, setDestinatie } = useTema();
    const [valori, setValori] = useState(valoriInitiale);
    const [ruleta, setRuleta] = useState({ activa: false, afisat: "", aleasa: null });
    const cautare = useCautare();
    const montat = useRef(true);

    useEffect(() => {
        montat.current = true;
        return () => {
            montat.current = false;
        };
    }, []);

    function schimbaTab(nou) {
        if (nou === tab) return;
        setTab(nou);
        cautare.reseteaza();
        setDestinatie(gasesteDestinatie(valori[nou][CAMP_DESTINATIE[nou]]));
    }

    function schimbaCamp(camp, valoare) {
        setValori((curente) => ({ ...curente, [tab]: { ...curente[tab], [camp]: valoare } }));
    }

    function inverseaza() {
        setValori((curente) => ({
            ...curente,
            zboruri: { ...curente.zboruri, din: curente.zboruri.catre, catre: curente.zboruri.din }
        }));
    }

    function porneste(tip, parametri) {
        setDestinatie(gasesteDestinatie(parametri[CAMP_DESTINATIE[tip]]));
        cautare.cauta(tip, parametri);
    }

    function alegeOras(oras) {
        const noi = {
            zboruri: { ...valori.zboruri, catre: oras },
            cazari: { ...valori.cazari, oras },
            masini: { ...valori.masini, oras }
        };
        setValori(noi);
        const { erori, curate } = valideaza(tab, noi[tab]);
        if (Object.keys(erori).length === 0) porneste(tab, curate);
    }

    async function surprinde() {
        if (ruleta.activa) return;
        const posibile = DESTINATII.filter((d) => d.oras !== ruleta.aleasa?.oras);
        const aleasa = posibile[Math.floor(Math.random() * posibile.length)];

        for (let i = 0; i < 12; i++) {
            const intermediar = DESTINATII[Math.floor(Math.random() * DESTINATII.length)];
            setRuleta({ activa: true, afisat: intermediar.oras, aleasa: null });
            await pauza(70 + i * i * 5);
            if (!montat.current) return;
        }
        setRuleta({ activa: false, afisat: aleasa.oras, aleasa });
        alegeOras(aleasa.oras);
    }

    const seIncarca = cautare.status === "loading";

    return (
        <View style={styles.pagina}>
            <View style={styles.erou}>
                <View style={styles.eyebrowRow}>
                    <View style={[styles.puls, { backgroundColor: paleta.accent }]} />
                    <Text style={styles.eyebrow}>PLECĂRI · {dataLizibila(dataAzi()).toUpperCase()}</Text>
                </View>

                <Text style={styles.titlu}>
                    {TITLURI[tab][0]}
                    <Text style={{ color: paleta.accent }}>{TITLURI[tab][1]}</Text>
                    {TITLURI[tab][2]}
                </Text>

                <Text style={styles.subtitlu}>{SUBTITLURI[tab]}</Text>
            </View>

            <View style={styles.unelte}>
                <TabSwitcher activ={tab} onSchimba={schimbaTab} />
                <Pressable
                    onPress={surprinde}
                    disabled={ruleta.activa}
                    style={({ pressed }) => [styles.butonSurpriza, pressed && { opacity: 0.85 }]}
                >
                    <IconZar size={18} color={paleta.accent} />
                    <Text style={styles.butonSurprizaText}>Surprinde-mă</Text>
                </Pressable>
            </View>

            {ruleta.afisat ? (
                <SurpriseBanner
                    afisat={ruleta.afisat}
                    aleasa={ruleta.aleasa}
                    ruleaza={ruleta.activa}
                    onInchide={() => setRuleta({ activa: false, afisat: "", aleasa: null })}
                />
            ) : null}

            <SearchForm
                tip={tab}
                valori={valori[tab]}
                onChange={schimbaCamp}
                onSubmit={(curate) => porneste(tab, curate)}
                onInverseaza={inverseaza}
                seIncarca={seIncarca}
            />

            <ResultList
                tip={tab}
                status={cautare.status}
                rezultate={cautare.rezultate}
                eroare={cautare.eroare}
                sursa={cautare.sursa}
                interogare={cautare.interogare}
                onReincearca={() => cautare.interogare && cautare.cauta(cautare.interogare.tip, cautare.interogare)}
                onSugestie={alegeOras}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    pagina: {
        gap: 20
    },
    erou: {
        gap: 10,
        paddingTop: 6
    },
    eyebrowRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    puls: {
        width: 7,
        height: 7,
        borderRadius: 4
    },
    eyebrow: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.2,
        color: CULORI_BAZA.textSoft
    },
    titlu: {
        fontWeight: "700",
        fontSize: 36,
        lineHeight: 40,
        letterSpacing: -0.8,
        color: CULORI_BAZA.text
    },
    subtitlu: {
        fontSize: 15,
        lineHeight: 22,
        color: CULORI_BAZA.textSoft
    },
    unelte: {
        gap: 10
    },
    butonSurpriza: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 11,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        ...UMBRA_M
    },
    butonSurprizaText: {
        fontWeight: "700",
        fontSize: 14,
        color: CULORI_BAZA.text
    }
});
