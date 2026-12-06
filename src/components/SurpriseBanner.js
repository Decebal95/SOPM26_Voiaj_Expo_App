import { Pressable, StyleSheet, Text, View } from "react-native";
import { codIata } from "../data/destinatii";
import { IconX } from "./Icons";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const LUNGIME_TABLA = 10;

function TablaSplitFlap({ text }) {
    const caractere = text.toUpperCase().padEnd(LUNGIME_TABLA, " ").slice(0, LUNGIME_TABLA).split("");
    return (
        <View style={styles.flapRand}>
            {caractere.map((caracter, i) => (
                <View key={i} style={styles.flap}>
                    <View style={styles.flapLinie} />
                    <Text style={styles.flapCaracter}>{caracter}</Text>
                </View>
            ))}
        </View>
    );
}

export default function SurpriseBanner({ afisat, aleasa, ruleaza, onInchide }) {
    return (
        <View style={styles.card}>
            <View style={styles.cap}>
                <Text style={styles.eticheta}>
                    {ruleaza ? "SE ALEGE DESTINAȚIA…" : "DESTINAȚIA TA SURPRIZĂ"}
                </Text>
                {!ruleaza && (
                    <Pressable onPress={onInchide} style={styles.butonInchide}>
                        <IconX size={15} color="#ffffff" />
                    </Pressable>
                )}
            </View>

            <View style={styles.tabla}>
                <TablaSplitFlap text={afisat} />
                <View style={styles.codBox}>
                    <Text style={styles.codText}>OTP → {codIata(afisat)}</Text>
                </View>
            </View>

            {!ruleaza && aleasa && (
                <Text style={styles.mesaj}>
                    <Text style={styles.mesajBold}>
                        {aleasa.steag} {aleasa.tara}.{" "}
                    </Text>
                    {aleasa.mesaj}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 18,
        borderRadius: 18,
        backgroundColor: CULORI_BAZA.ink,
        gap: 12,
        ...UMBRA_M
    },
    cap: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 28
    },
    eticheta: {
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 1.2,
        color: "rgba(255, 255, 255, 0.55)"
    },
    butonInchide: {
        width: 28,
        height: 28,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.2)",
        alignItems: "center",
        justifyContent: "center"
    },
    tabla: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 10
    },
    flapRand: {
        flexDirection: "row",
        gap: 3
    },
    flap: {
        width: 23,
        height: 32,
        borderRadius: 4,
        backgroundColor: "#1b263e",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden"
    },
    flapLinie: {
        position: "absolute",
        left: 0,
        right: 0,
        top: "50%",
        height: 1,
        backgroundColor: "rgba(0, 0, 0, 0.55)"
    },
    flapCaracter: {
        fontWeight: "700",
        fontSize: 16,
        color: CULORI_BAZA.flap
    },
    codBox: {
        paddingVertical: 5,
        paddingHorizontal: 9,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.2)"
    },
    codText: {
        fontWeight: "700",
        fontSize: 12,
        letterSpacing: 0.8,
        color: CULORI_BAZA.flap
    },
    mesaj: {
        fontSize: 14,
        lineHeight: 20,
        color: "rgba(255, 255, 255, 0.78)"
    },
    mesajBold: {
        color: "#ffffff",
        fontWeight: "700"
    }
});
