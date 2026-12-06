import { useState } from "react";
import { ActivityIndicator, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { valideaza } from "../utils/validare";
import { dataAzi, dataLizibila } from "../utils/date";
import { DESTINATII, ORIGINE } from "../data/destinatii";
import { IconAvion, IconInversare, IconMasina, IconPat } from "./Icons";
import { useTema } from "../context/TemaContext";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const ICONITE = { zboruri: IconAvion, cazari: IconPat, masini: IconMasina };

export const CONFIG_FORMULARE = {
    zboruri: {
        titlu: "Caută zboruri",
        buton: "Caută zboruri",
        campuri: [
            { nume: "din", eticheta: "De unde pleci", tip: "text", placeholder: "ex: București", lista: true },
            { nume: "catre", eticheta: "Unde ajungi", tip: "text", placeholder: "ex: Londra", lista: true },
            { nume: "data", eticheta: "Data plecării", tip: "date" }
        ]
    },
    cazari: {
        titlu: "Caută cazări",
        buton: "Caută cazări",
        campuri: [
            { nume: "oras", eticheta: "Orașul", tip: "text", placeholder: "ex: Paris", lista: true },
            { nume: "nopti", eticheta: "Nopți", tip: "number" },
            { nume: "data", eticheta: "Check-in", tip: "date" }
        ]
    },
    masini: {
        titlu: "Mașini de închiriat",
        buton: "Caută mașini",
        campuri: [
            { nume: "oras", eticheta: "Preluare din", tip: "text", placeholder: "ex: Roma", lista: true },
            { nume: "zile", eticheta: "Zile", tip: "number" },
            { nume: "data", eticheta: "Data preluării", tip: "date" }
        ]
    }
};

function parseazaData(dataText) {
    if (!dataText) return new Date();
    const [a, l, z] = dataText.split("-").map(Number);
    return new Date(a, l - 1, z);
}

export default function SearchForm({ tip, valori, onChange, onSubmit, seIncarca = false, onInverseaza }) {
    const config = CONFIG_FORMULARE[tip];
    const Icon = ICONITE[tip];
    const { paleta } = useTema();
    const [erori, setErori] = useState({});
    const [campFocusat, setCampFocusat] = useState(null);
    const [arataCalendar, setArataCalendar] = useState(false);

    function handleSubmit() {
        const { erori: eroriNoi, curate } = valideaza(tip, valori);
        setErori(eroriNoi);
        if (Object.keys(eroriNoi).length > 0) return;
        onSubmit(curate);
    }

    function handleCamp(nume, valoare) {
        onChange(nume, valoare);
        if (erori[nume]) {
            setErori((curente) => {
                const copie = { ...curente };
                delete copie[nume];
                return copie;
            });
        }
    }

    const sugestiiOrase = [ORIGINE, ...DESTINATII];

    return (
        <View style={styles.panou}>
            <View style={styles.cap}>
                <View style={styles.titluRow}>
                    <View style={[styles.bula, { backgroundColor: paleta.accentSoft }]}>
                        <Icon size={17} color={paleta.accent} />
                    </View>
                    <Text style={styles.titlu}>{config.titlu}</Text>
                </View>

                {tip === "zboruri" && onInverseaza && (
                    <Pressable onPress={onInverseaza} style={styles.butonIcon}>
                        <IconInversare size={17} color={CULORI_BAZA.text} />
                    </Pressable>
                )}
            </View>

            <View style={styles.campuri}>
                {config.campuri.map((camp) => {
                    const eroare = erori[camp.nume];
                    const valoare = valori[camp.nume] ?? "";
                    const filtruOrase =
                        camp.lista && campFocusat === camp.nume
                            ? sugestiiOrase
                                  .filter((d) =>
                                      d.oras.toLowerCase().includes(String(valoare).trim().toLowerCase())
                                  )
                                  .slice(0, 5)
                            : [];

                    return (
                        <View key={camp.nume} style={styles.camp}>
                            <Text style={styles.eticheta}>{camp.eticheta}</Text>

                            {camp.tip === "date" ? (
                                <>
                                    <Pressable
                                        onPress={() => setArataCalendar((v) => !v)}
                                        style={[styles.input, eroare && styles.inputEroare]}
                                    >
                                        <Text style={styles.inputText}>
                                            {valoare ? `${dataLizibila(valoare)} (${valoare})` : "Alege data"}
                                        </Text>
                                    </Pressable>
                                    {arataCalendar && (
                                        <DateTimePicker
                                            value={parseazaData(valoare)}
                                            mode="date"
                                            display={Platform.OS === "ios" ? "inline" : "default"}
                                            minimumDate={new Date()}
                                            onChange={(_, selectedDate) => {
                                                if (Platform.OS === "android") setArataCalendar(false);
                                                if (selectedDate) {
                                                    handleCamp(camp.nume, dataAzi(selectedDate));
                                                }
                                            }}
                                        />
                                    )}
                                </>
                            ) : (
                                <TextInput
                                    value={String(valoare)}
                                    onChangeText={(txt) => handleCamp(camp.nume, txt)}
                                    onFocus={() => setCampFocusat(camp.nume)}
                                    onBlur={() => setTimeout(() => setCampFocusat(null), 150)}
                                    placeholder={camp.placeholder}
                                    placeholderTextColor={CULORI_BAZA.textFaint}
                                    keyboardType={camp.tip === "number" ? "number-pad" : "default"}
                                    style={[
                                        styles.input,
                                        campFocusat === camp.nume && { borderColor: paleta.accent },
                                        eroare && styles.inputEroare
                                    ]}
                                />
                            )}

                            {filtruOrase.length > 0 && (
                                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sugestiiRow}>
                                    {filtruOrase.map((d) => (
                                        <Pressable
                                            key={d.oras}
                                            onPress={() => {
                                                handleCamp(camp.nume, d.oras);
                                                setCampFocusat(null);
                                            }}
                                            style={styles.sugestieChip}
                                        >
                                            <Text style={styles.sugestieChipText}>{d.oras}</Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            )}

                            {eroare && <Text style={styles.eroareText}>{eroare}</Text>}
                        </View>
                    );
                })}
            </View>

            <Pressable
                onPress={handleSubmit}
                disabled={seIncarca}
                style={({ pressed }) => [
                    styles.butonPrincipal,
                    pressed && { opacity: 0.9 },
                    seIncarca && { opacity: 0.85 }
                ]}
            >
                {seIncarca ? (
                    <View style={styles.loadingRow}>
                        <ActivityIndicator color="#ffffff" size="small" />
                        <Text style={styles.butonPrincipalText}>Se caută…</Text>
                    </View>
                ) : (
                    <Text style={styles.butonPrincipalText}>{config.buton}</Text>
                )}
                <View style={[styles.linieAccent, { backgroundColor: paleta.accent }]} />
            </Pressable>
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
        gap: 16,
        ...UMBRA_M
    },
    cap: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    titluRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    bula: {
        width: 32,
        height: 32,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center"
    },
    titlu: {
        fontWeight: "700",
        fontSize: 18,
        color: CULORI_BAZA.text
    },
    butonIcon: {
        width: 38,
        height: 38,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        alignItems: "center",
        justifyContent: "center"
    },
    campuri: {
        gap: 12
    },
    camp: {
        gap: 5
    },
    eticheta: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1,
        textTransform: "uppercase",
        color: CULORI_BAZA.textFaint
    },
    input: {
        paddingVertical: 12,
        paddingHorizontal: 13,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        fontSize: 15,
        fontWeight: "500",
        color: CULORI_BAZA.text
    },
    inputText: {
        fontSize: 15,
        fontWeight: "500",
        color: CULORI_BAZA.text
    },
    inputEroare: {
        borderColor: CULORI_BAZA.danger
    },
    sugestiiRow: {
        marginTop: 4
    },
    sugestieChip: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        marginRight: 6,
        borderRadius: 8,
        backgroundColor: CULORI_BAZA.field,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border
    },
    sugestieChipText: {
        fontSize: 12,
        fontWeight: "600",
        color: CULORI_BAZA.textSoft
    },
    eroareText: {
        fontSize: 12,
        fontWeight: "500",
        color: CULORI_BAZA.danger
    },
    butonPrincipal: {
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 15,
        paddingHorizontal: 18,
        borderRadius: 12,
        backgroundColor: CULORI_BAZA.ink
    },
    loadingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    butonPrincipalText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 16
    },
    linieAccent: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 3
    }
});
