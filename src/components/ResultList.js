import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import Slider from "@react-native-community/slider";
import ResultCard from "./ResultCard";
import { useSalvate } from "../context/SalvateContext";
import { useToast } from "../context/ToastContext";
import { useTema } from "../context/TemaContext";
import { DESTINATII, codIata } from "../data/destinatii";
import { dataLizibila } from "../utils/date";
import { formateazaNumar } from "../utils/text";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const MESAJE_INCARCARE = {
    zboruri: "Căutăm cele mai bune zboruri…",
    cazari: "Căutăm camere libere…",
    masini: "Căutăm mașini disponibile…"
};

const SUGESTII = ["Londra", "Barcelona", "Paris", "Lisabona", "Tokyo", "Maldive"]
    .map((oras) => DESTINATII.find((d) => d.oras === oras))
    .filter(Boolean);

function Sugestii({ tip, onSugestie }) {
    const { paleta } = useTema();

    return (
        <View style={styles.panou}>
            <Text style={styles.etichetaMono}>
                {tip === "zboruri" ? "PLECĂRI POPULARE DIN OTP" : "ORAȘE CĂUTATE DES"}
            </Text>
            <View style={styles.sugestiiGrid}>
                {SUGESTII.map((d) => (
                    <Pressable
                        key={d.oras}
                        onPress={() => onSugestie(d.oras)}
                        style={({ pressed }) => [styles.sugestieCard, pressed && { opacity: 0.85 }]}
                    >
                        <Text style={styles.sugestieSteag}>{d.steag}</Text>
                        <Text style={[styles.sugestieCod, { color: paleta.accent }]}>{codIata(d.oras)}</Text>
                        <Text style={styles.sugestieOras}>{d.oras}</Text>
                        <Text style={styles.sugestieTara}>{d.tara}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

function Incarcare({ tip }) {
    const { paleta } = useTema();
    return (
        <View style={styles.incarcareBox}>
            <ActivityIndicator size="large" color={paleta.accent} />
            <Text style={styles.incarcareText}>{MESAJE_INCARCARE[tip]}</Text>
            <View style={styles.schelet} />
            <View style={styles.schelet} />
        </View>
    );
}

function titluRezultate(interogare) {
    if (!interogare) return "Rezultate";
    if (interogare.tip === "zboruri") return `${codIata(interogare.din)} → ${codIata(interogare.catre)}`;
    if (interogare.tip === "cazari") return `Cazări în ${interogare.oras}`;
    return `Mașini în ${interogare.oras}`;
}

export default function ResultList({ tip, status, rezultate, eroare, sursa, interogare, onReincearca, onSugestie }) {
    const [sortare, setSortare] = useState("pret-crescator");
    const [limita, setLimita] = useState(100);
    const [doarDirecte, setDoarDirecte] = useState(false);
    const { esteSalvat, comuta } = useSalvate();
    const { arata } = useToast();
    const { paleta } = useTema();

    const { minim, maxim } = useMemo(() => {
        const preturi = rezultate.map((r) => r.pret);
        return { minim: preturi.length ? Math.min(...preturi) : 0, maxim: preturi.length ? Math.max(...preturi) : 0 };
    }, [rezultate]);
    const pretMaxim = Math.round(minim + ((maxim - minim) * limita) / 100);

    const vizibile = useMemo(() => {
        const filtrate = rezultate
            .filter((r) => limita === 100 || r.pret <= pretMaxim)
            .filter((r) => !doarDirecte || r.extra?.escale === "Direct");
        const copie = [...filtrate];
        if (sortare === "pret-crescator") copie.sort((a, b) => a.pret - b.pret);
        if (sortare === "pret-descrescator") copie.sort((a, b) => b.pret - a.pret);
        if (sortare === "nota") copie.sort((a, b) => Number(b.extra?.nota ?? 0) - Number(a.extra?.nota ?? 0));
        return copie;
    }, [rezultate, sortare, limita, pretMaxim, doarDirecte]);

    const { idIeftin, idNotaMaxima } = useMemo(() => {
        if (rezultate.length === 0) return { idIeftin: null, idNotaMaxima: null };
        const ieftin = rezultate.reduce((a, b) => (b.pret < a.pret ? b : a));
        const cuNota = rezultate.filter((r) => r.extra?.nota && r.extra.nota !== "—");
        const top = cuNota.length ? cuNota.reduce((a, b) => (Number(b.extra.nota) > Number(a.extra.nota) ? b : a)) : null;
        return { idIeftin: ieftin.id, idNotaMaxima: top?.id ?? null };
    }, [rezultate]);

    function comutaSalvat(rezultat) {
        const adaugat = comuta(rezultat);
        arata(adaugat ? "Salvat în Favorite" : "Scos din Favorite", adaugat ? "succes" : "info");
    }

    if (status === "idle") return <Sugestii tip={tip} onSugestie={onSugestie} />;
    if (status === "loading") return <Incarcare tip={tip} />;

    if (status === "error") {
        return (
            <View style={[styles.mesaj, styles.mesajEroare]}>
                <Text style={styles.mesajTitluEroare}>Căutarea nu a mers.</Text>
                <Text style={styles.mesajText}>{eroare}</Text>
                <Pressable onPress={onReincearca} style={styles.butonSecundar}>
                    <Text style={styles.butonSecundarText}>Încearcă din nou</Text>
                </Pressable>
            </View>
        );
    }

    if (rezultate.length === 0) {
        return (
            <View style={styles.mesaj}>
                <Text style={styles.mesajTitlu}>Nicio ofertă pentru această căutare.</Text>
                <Text style={styles.mesajText}>Încearcă altă dată sau alt oraș.</Text>
            </View>
        );
    }

    const optiuniSortare = [
        { id: "pret-crescator", label: "Preț ↑" },
        { id: "pret-descrescator", label: "Preț ↓" },
        ...(tip === "cazari" ? [{ id: "nota", label: "Notă ★" }] : [])
    ];

    return (
        <View style={styles.rezultate}>
            <View style={styles.cap}>
                <Text style={styles.titlu}>{titluRezultate(interogare)}</Text>
                <View style={styles.meta}>
                    {interogare?.data && <Text style={styles.metaText}>{dataLizibila(interogare.data)}</Text>}
                    <Text style={styles.metaText}>
                        {vizibile.length} din {rezultate.length} oferte
                    </Text>
                    <View style={[styles.sursa, sursa === "live" ? styles.sursaLive : styles.sursaDemo]}>
                        <Text style={[styles.sursaText, sursa === "live" && styles.sursaLiveText]}>
                            {sursa === "live" ? "LIVE" : "DATE DEMONSTRATIVE"}
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.controaleCard}>
                <View style={styles.sortareRow}>
                    {optiuniSortare.map((opt) => {
                        const activ = sortare === opt.id;
                        return (
                            <Pressable
                                key={opt.id}
                                onPress={() => setSortare(opt.id)}
                                style={[
                                    styles.chipControl,
                                    activ && { backgroundColor: CULORI_BAZA.ink, borderColor: CULORI_BAZA.ink }
                                ]}
                            >
                                <Text style={[styles.chipControlText, activ && { color: "#ffffff" }]}>{opt.label}</Text>
                            </Pressable>
                        );
                    })}

                    {tip === "zboruri" && (
                        <Pressable
                            onPress={() => setDoarDirecte((v) => !v)}
                            style={[
                                styles.chipControl,
                                doarDirecte && { backgroundColor: paleta.accent, borderColor: paleta.accent }
                            ]}
                        >
                            <Text style={[styles.chipControlText, doarDirecte && { color: "#ffffff" }]}>
                                Doar directe
                            </Text>
                        </Pressable>
                    )}
                </View>

                {maxim > minim && (
                    <View style={styles.sliderBox}>
                        <View style={styles.sliderHeader}>
                            <Text style={styles.etichetaMono}>PREȚ MAXIM</Text>
                            <Text style={styles.pretMaximText}>{formateazaNumar(pretMaxim)} RON</Text>
                        </View>
                        <Slider
                            minimumValue={0}
                            maximumValue={100}
                            step={1}
                            value={limita}
                            onValueChange={setLimita}
                            minimumTrackTintColor={paleta.accent}
                            maximumTrackTintColor={CULORI_BAZA.borderStrong}
                            thumbTintColor={paleta.accent}
                        />
                    </View>
                )}
            </View>

            <View style={styles.lista}>
                {vizibile.map((r) => (
                    <ResultCard
                        key={r.id}
                        rezultat={r}
                        salvat={esteSalvat(r.id)}
                        onComutaSalvat={() => comutaSalvat(r)}
                        sticker={
                            r.id === idIeftin
                                ? "Cel mai ieftin"
                                : tip === "cazari" && r.id === idNotaMaxima
                                  ? "Nota maximă"
                                  : null
                        }
                    />
                ))}
            </View>

            {vizibile.length === 0 && (
                <View style={styles.mesaj}>
                    <Text style={styles.mesajText}>
                        {doarDirecte
                            ? "Nicio ofertă directă cu aceste filtre. Dezactivează „Doar directe“ sau mărește limita de preț."
                            : `Nicio ofertă sub ${formateazaNumar(pretMaxim)} RON. Mută limita de preț spre dreapta.`}
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    panou: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        padding: 18,
        gap: 14,
        ...UMBRA_M
    },
    etichetaMono: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.2,
        color: CULORI_BAZA.textFaint
    },
    sugestiiGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10
    },
    sugestieCard: {
        width: "48%",
        padding: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.surface,
        gap: 2
    },
    sugestieSteag: {
        position: "absolute",
        right: 12,
        top: 12,
        fontSize: 16
    },
    sugestieCod: {
        fontWeight: "700",
        fontSize: 19
    },
    sugestieOras: {
        fontWeight: "700",
        fontSize: 15,
        color: CULORI_BAZA.text
    },
    sugestieTara: {
        fontSize: 12,
        color: CULORI_BAZA.textFaint
    },
    incarcareBox: {
        alignItems: "center",
        paddingVertical: 24,
        gap: 12
    },
    incarcareText: {
        fontWeight: "600",
        fontSize: 15,
        color: CULORI_BAZA.textSoft
    },
    schelet: {
        width: "100%",
        height: 110,
        borderRadius: 18,
        backgroundColor: "rgba(255, 255, 255, 0.65)",
        borderWidth: 1,
        borderColor: CULORI_BAZA.border
    },
    mesaj: {
        padding: 18,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        gap: 8
    },
    mesajEroare: {
        borderColor: "rgba(194, 58, 58, 0.4)"
    },
    mesajTitlu: {
        fontWeight: "700",
        fontSize: 15,
        color: CULORI_BAZA.text
    },
    mesajTitluEroare: {
        fontWeight: "700",
        fontSize: 15,
        color: CULORI_BAZA.danger
    },
    mesajText: {
        fontSize: 14,
        color: CULORI_BAZA.textSoft
    },
    butonSecundar: {
        alignSelf: "flex-start",
        paddingVertical: 8,
        paddingHorizontal: 13,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface
    },
    butonSecundarText: {
        fontWeight: "600",
        fontSize: 13,
        color: CULORI_BAZA.text
    },
    rezultate: {
        gap: 14
    },
    cap: {
        gap: 4
    },
    titlu: {
        fontWeight: "700",
        fontSize: 22,
        color: CULORI_BAZA.text
    },
    meta: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8
    },
    metaText: {
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    sursa: {
        paddingVertical: 3,
        paddingHorizontal: 7,
        borderRadius: 6
    },
    sursaDemo: {
        backgroundColor: "rgba(15, 26, 46, 0.06)"
    },
    sursaLive: {
        backgroundColor: CULORI_BAZA.successSoft
    },
    sursaText: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.8,
        color: CULORI_BAZA.textSoft
    },
    sursaLiveText: {
        color: CULORI_BAZA.success
    },
    controaleCard: {
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        gap: 12
    },
    sortareRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    },
    chipControl: {
        paddingVertical: 7,
        paddingHorizontal: 12,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface
    },
    chipControlText: {
        fontSize: 13,
        fontWeight: "600",
        color: CULORI_BAZA.text
    },
    sliderBox: {
        gap: 4
    },
    sliderHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    pretMaximText: {
        fontSize: 13,
        fontWeight: "700",
        color: CULORI_BAZA.text
    },
    lista: {
        gap: 12
    }
});
