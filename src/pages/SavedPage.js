import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ResultCard from "../components/ResultCard";
import NumarAnimat from "../components/NumarAnimat";
import { IconInima } from "../components/Icons";
import { useSalvate } from "../context/SalvateContext";
import { useToast } from "../context/ToastContext";
import { useTema } from "../context/TemaContext";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const GRUPURI = [
    { tip: "zboruri", titlu: "Zboruri" },
    { tip: "cazari", titlu: "Cazări" },
    { tip: "masini", titlu: "Mașini" }
];

export default function SavedPage({ onNavigheaza }) {
    const { salvate, comuta, goleste } = useSalvate();
    const { arata } = useToast();
    const { paleta } = useTema();
    const [confirmaGolire, setConfirmaGolire] = useState(false);

    const grupuri = useMemo(
        () => GRUPURI.map((g) => ({ ...g, elemente: salvate.filter((s) => s.tip === g.tip) })).filter((g) => g.elemente.length > 0),
        [salvate]
    );

    const buget = salvate.filter((s) => s.moneda === "RON").reduce((total, s) => total + s.pret, 0);

    function scoate(oferta) {
        comuta(oferta);
        arata("Scos din Favorite");
    }

    function golesteTot() {
        goleste();
        setConfirmaGolire(false);
        arata("Lista de favorite a fost golită");
    }

    return (
        <View style={styles.pagina}>
            <View style={styles.erou}>
                <Text style={styles.eyebrow}>FAVORITE · SALVATE PE TELEFON</Text>
                <Text style={styles.titlu}>
                    Planul tău de <Text style={{ color: paleta.accent }}>vacanță</Text>
                </Text>
            </View>

            {salvate.length === 0 ? (
                <View style={styles.panouGol}>
                    <IconInima umplut size={28} color={CULORI_BAZA.heart} />
                    <Text style={styles.golTitlu}>Încă nu ai salvat nimic</Text>
                    <Text style={styles.golText}>
                        Apasă inima de pe orice ofertă și o găsești aici, chiar și după ce închizi aplicația.
                    </Text>
                    <Pressable
                        onPress={() => onNavigheaza("cauta")}
                        style={[styles.butonLink, { backgroundColor: paleta.accent }]}
                    >
                        <Text style={styles.butonLinkText}>Începe o căutare</Text>
                    </Pressable>
                </View>
            ) : (
                <>
                    <View style={styles.panouRezumat}>
                        <View style={styles.cifreRow}>
                            <View style={styles.cifra}>
                                <Text style={styles.etichetaMono}>BUGET ESTIMAT</Text>
                                <View style={styles.sumaRow}>
                                    <NumarAnimat valoare={buget} style={styles.sumaValoare} />
                                    <Text style={styles.sumaMoneda}>RON</Text>
                                </View>
                            </View>
                            <View style={styles.cifra}>
                                <Text style={styles.etichetaMono}>OFERTE</Text>
                                <Text style={styles.sumaValoare}>{salvate.length}</Text>
                            </View>
                        </View>

                        <View style={styles.actiuneBox}>
                            {confirmaGolire ? (
                                <View style={styles.confirmareRow}>
                                    <Text style={styles.confirmareText}>Ștergi toate ofertele?</Text>
                                    <Pressable onPress={golesteTot} style={styles.butonPericol}>
                                        <Text style={styles.butonPericolText}>Da, șterge</Text>
                                    </Pressable>
                                    <Pressable onPress={() => setConfirmaGolire(false)} style={styles.butonSecundar}>
                                        <Text style={styles.butonSecundarText}>Nu</Text>
                                    </Pressable>
                                </View>
                            ) : (
                                <Pressable onPress={() => setConfirmaGolire(true)} style={styles.butonSecundar}>
                                    <Text style={styles.butonSecundarText}>Golește lista</Text>
                                </Pressable>
                            )}
                        </View>
                    </View>

                    {grupuri.map((grup) => (
                        <View key={grup.tip} style={styles.grup}>
                            <View style={styles.grupCap}>
                                <Text style={styles.grupTitlu}>{grup.titlu}</Text>
                                <View style={styles.insigna}>
                                    <Text style={styles.insignaText}>{grup.elemente.length}</Text>
                                </View>
                            </View>
                            <View style={styles.lista}>
                                {grup.elemente.map((oferta) => (
                                    <ResultCard
                                        key={oferta.id}
                                        rezultat={oferta}
                                        salvat
                                        onComutaSalvat={() => scoate(oferta)}
                                    />
                                ))}
                            </View>
                        </View>
                    ))}
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    pagina: {
        gap: 20
    },
    erou: {
        gap: 8,
        paddingTop: 6
    },
    eyebrow: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.2,
        color: CULORI_BAZA.textSoft
    },
    titlu: {
        fontWeight: "700",
        fontSize: 32,
        lineHeight: 36,
        letterSpacing: -0.6,
        color: CULORI_BAZA.text
    },
    panouGol: {
        padding: 24,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        alignItems: "flex-start",
        gap: 12,
        ...UMBRA_M
    },
    golTitlu: {
        fontWeight: "700",
        fontSize: 19,
        color: CULORI_BAZA.text
    },
    golText: {
        fontSize: 14,
        lineHeight: 20,
        color: CULORI_BAZA.textSoft
    },
    butonLink: {
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10
    },
    butonLinkText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 14
    },
    panouRezumat: {
        padding: 18,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        gap: 16,
        ...UMBRA_M
    },
    cifreRow: {
        flexDirection: "row",
        gap: 32
    },
    cifra: {
        gap: 4
    },
    etichetaMono: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.1,
        color: CULORI_BAZA.textFaint
    },
    sumaRow: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: 5
    },
    sumaValoare: {
        fontWeight: "700",
        fontSize: 28,
        color: CULORI_BAZA.text
    },
    sumaMoneda: {
        fontWeight: "600",
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    actiuneBox: {
        borderTopWidth: 1,
        borderTopColor: CULORI_BAZA.border,
        paddingTop: 12
    },
    confirmareRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8
    },
    confirmareText: {
        fontWeight: "600",
        fontSize: 14,
        color: CULORI_BAZA.text
    },
    butonPericol: {
        paddingVertical: 8,
        paddingHorizontal: 13,
        borderRadius: 10,
        backgroundColor: CULORI_BAZA.danger
    },
    butonPericolText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 13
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
    grup: {
        gap: 12
    },
    grupCap: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    grupTitlu: {
        fontWeight: "700",
        fontSize: 19,
        color: CULORI_BAZA.text
    },
    insigna: {
        minWidth: 20,
        height: 20,
        paddingHorizontal: 6,
        borderRadius: 10,
        backgroundColor: CULORI_BAZA.ink,
        alignItems: "center",
        justifyContent: "center"
    },
    insignaText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 11
    },
    lista: {
        gap: 12
    }
});
