import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useCursValutar } from "../hooks/useCursValutar";
import { formateazaNumar } from "../utils/text";
import { dataLizibila } from "../utils/date";
import NumarAnimat from "./NumarAnimat";
import { IconInversare, IconX } from "./Icons";
import { CULORI_BAZA } from "../theme";

const MONEDE = [
    { cod: "EUR", simbol: "€" },
    { cod: "USD", simbol: "$" },
    { cod: "GBP", simbol: "£" }
];

export default function CurrencyModal({ deschis, onInchide }) {
    const { curs, status, data } = useCursValutar();
    const [suma, setSuma] = useState("100");
    const [moneda, setMoneda] = useState("EUR");
    const [spreRon, setSpreRon] = useState(true);

    const valoare = Math.max(0, parseFloat(String(suma).replace(",", ".")) || 0);
    const rata = curs[moneda];
    const rezultat = spreRon ? valoare * rata : valoare / rata;
    const [deLa, panaLa] = spreRon ? [moneda, "RON"] : ["RON", moneda];

    return (
        <Modal visible={deschis} transparent animationType="fade" onRequestClose={onInchide}>
            <Pressable style={styles.fundal} onPress={onInchide}>
                <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
                    <View style={styles.cap}>
                        <View>
                            <Text style={styles.titlu}>Calculator valutar</Text>
                            <Text style={styles.subtitlu}>Cât te costă vacanța în lei.</Text>
                        </View>
                        <Pressable onPress={onInchide} style={styles.butonIcon}>
                            <IconX size={17} color={CULORI_BAZA.text} />
                        </Pressable>
                    </View>

                    <View style={styles.camp}>
                        <Text style={styles.eticheta}>SUMA ÎN {deLa}</Text>
                        <TextInput
                            value={suma}
                            onChangeText={setSuma}
                            keyboardType="decimal-pad"
                            style={styles.input}
                        />
                    </View>

                    <View style={styles.randMonede}>
                        <View style={styles.monedeGroup}>
                            {MONEDE.map((m) => {
                                const activa = m.cod === moneda;
                                return (
                                    <Pressable
                                        key={m.cod}
                                        onPress={() => setMoneda(m.cod)}
                                        style={[styles.monedaBtn, activa && styles.monedaBtnActiva]}
                                    >
                                        <Text style={[styles.monedaText, activa && styles.monedaTextActiva]}>
                                            {m.simbol} {m.cod}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>

                        <Pressable onPress={() => setSpreRon((v) => !v)} style={styles.butonIcon}>
                            <IconInversare size={17} color={CULORI_BAZA.text} />
                        </Pressable>
                    </View>

                    <View style={styles.rezultatBox}>
                        <Text style={styles.eticheta}>
                            {formateazaNumar(valoare, 2)} {deLa} =
                        </Text>
                        <Text style={styles.rezultatSuma}>
                            <NumarAnimat valoare={rezultat} zecimale={2} style={styles.rezultatSuma} /> {panaLa}
                        </Text>
                        <Text style={styles.rezultatCurs}>
                            1 {moneda} = {formateazaNumar(rata, 4)} RON ·{" "}
                            {status === "loading"
                                ? "se încarcă cursul zilei…"
                                : status === "success"
                                  ? `curs BCE din ${dataLizibila(data, { day: "numeric", month: "long" })}`
                                  : "curs aproximativ, fără conexiune"}
                        </Text>
                    </View>

                    <Pressable onPress={onInchide} style={styles.butonPrincipal}>
                        <Text style={styles.butonPrincipalText}>Gata</Text>
                    </Pressable>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    fundal: {
        flex: 1,
        backgroundColor: "rgba(15, 26, 46, 0.42)",
        justifyContent: "center",
        padding: 18
    },
    modal: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.surface,
        padding: 22,
        gap: 16
    },
    cap: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start"
    },
    titlu: {
        fontWeight: "700",
        fontSize: 20,
        color: CULORI_BAZA.text
    },
    subtitlu: {
        fontSize: 14,
        color: CULORI_BAZA.textSoft,
        marginTop: 2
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
    camp: {
        gap: 6
    },
    eticheta: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1,
        color: CULORI_BAZA.textFaint
    },
    input: {
        paddingVertical: 12,
        paddingHorizontal: 13,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        fontSize: 18,
        fontWeight: "600",
        color: CULORI_BAZA.text
    },
    randMonede: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    monedeGroup: {
        flex: 1,
        flexDirection: "row",
        padding: 3,
        borderRadius: 10,
        backgroundColor: CULORI_BAZA.field
    },
    monedaBtn: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: "center"
    },
    monedaBtnActiva: {
        backgroundColor: CULORI_BAZA.surface,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border
    },
    monedaText: {
        fontWeight: "600",
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    monedaTextActiva: {
        color: CULORI_BAZA.text
    },
    rezultatBox: {
        padding: 18,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.field,
        alignItems: "center",
        gap: 6
    },
    rezultatSuma: {
        fontWeight: "700",
        fontSize: 28,
        color: CULORI_BAZA.text
    },
    rezultatCurs: {
        fontSize: 12,
        color: CULORI_BAZA.textFaint,
        textAlign: "center"
    },
    butonPrincipal: {
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: CULORI_BAZA.ink,
        alignItems: "center"
    },
    butonPrincipalText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 16
    }
});
