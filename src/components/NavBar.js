import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSalvate } from "../context/SalvateContext";
import { useTema } from "../context/TemaContext";
import CurrencyModal from "./CurrencyModal";
import { IconAvion, IconValuta } from "./Icons";
import { CULORI_BAZA } from "../theme";

const LINKURI = [
    { id: "cauta", eticheta: "Caută" },
    { id: "salvate", eticheta: "Favorite" },
    { id: "despre", eticheta: "Despre" }
];

export default function NavBar({ paginaActiva, onNavigheaza }) {
    const [calculatorDeschis, setCalculatorDeschis] = useState(false);
    const { salvate } = useSalvate();
    const { paleta } = useTema();
    const insets = useSafeAreaInsets();
    const inchideCalculator = useCallback(() => setCalculatorDeschis(false), []);

    return (
        <>
            <View style={[styles.nav, { paddingTop: Math.max(10, insets.top + 6) }]}>
                <View style={styles.interior}>
                    <Pressable onPress={() => onNavigheaza("cauta")} style={styles.logo}>
                        <View style={styles.logoSemn}>
                            <View style={{ transform: [{ rotate: "45deg" }] }}>
                                <IconAvion size={14} color="#ffffff" />
                            </View>
                        </View>
                        <Text style={styles.logoText}>VOIAJ</Text>
                    </Pressable>

                    <View style={styles.linkuri}>
                        {LINKURI.map((link) => {
                            const activ = paginaActiva === link.id;
                            return (
                                <Pressable
                                    key={link.id}
                                    onPress={() => onNavigheaza(link.id)}
                                    style={styles.link}
                                >
                                    <Text style={[styles.linkText, activ && styles.linkTextActiv]}>
                                        {link.eticheta}
                                    </Text>
                                    {link.id === "salvate" && salvate.length > 0 && (
                                        <View style={styles.insigna}>
                                            <Text style={styles.insignaText}>{salvate.length}</Text>
                                        </View>
                                    )}
                                    {activ && <View style={[styles.pastila, { backgroundColor: paleta.accent }]} />}
                                </Pressable>
                            );
                        })}
                    </View>

                    <Pressable onPress={() => setCalculatorDeschis(true)} style={styles.butonValuta}>
                        <IconValuta size={17} color={CULORI_BAZA.text} />
                    </Pressable>
                </View>
            </View>
            <CurrencyModal deschis={calculatorDeschis} onInchide={inchideCalculator} />
        </>
    );
}

const styles = StyleSheet.create({
    nav: {
        borderBottomWidth: 1,
        borderBottomColor: CULORI_BAZA.border,
        backgroundColor: "rgba(255, 255, 255, 0.88)",
        paddingBottom: 10,
        paddingHorizontal: 14
    },
    interior: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
    },
    logo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginRight: "auto"
    },
    logoSemn: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: CULORI_BAZA.ink,
        alignItems: "center",
        justifyContent: "center"
    },
    logoText: {
        fontWeight: "700",
        fontSize: 15,
        letterSpacing: 1.8,
        color: CULORI_BAZA.text
    },
    linkuri: {
        flexDirection: "row",
        alignItems: "center",
        gap: 2
    },
    link: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        paddingVertical: 7,
        paddingHorizontal: 9
    },
    linkText: {
        fontWeight: "600",
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    linkTextActiv: {
        color: CULORI_BAZA.text
    },
    pastila: {
        position: "absolute",
        left: 9,
        right: 9,
        bottom: -10,
        height: 2,
        borderRadius: 2
    },
    insigna: {
        minWidth: 18,
        height: 18,
        paddingHorizontal: 4,
        borderRadius: 9,
        backgroundColor: CULORI_BAZA.ink,
        alignItems: "center",
        justifyContent: "center"
    },
    insignaText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 10
    },
    butonValuta: {
        width: 36,
        height: 36,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 2
    }
});
