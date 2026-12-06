import { Pressable, StyleSheet, Text, View } from "react-native";
import { IconAvion, IconMasina, IconPat } from "./Icons";
import { useTema } from "../context/TemaContext";
import { CULORI_BAZA, UMBRA_M } from "../theme";

export const TABURI = [
    { id: "zboruri", eticheta: "Zboruri", Icon: IconAvion },
    { id: "cazari", eticheta: "Cazări", Icon: IconPat },
    { id: "masini", eticheta: "Mașini", Icon: IconMasina }
];

export default function TabSwitcher({ activ, onSchimba }) {
    const { paleta } = useTema();

    return (
        <View style={styles.container}>
            {TABURI.map(({ id, eticheta, Icon }) => {
                const selectat = id === activ;
                return (
                    <Pressable
                        key={id}
                        onPress={() => onSchimba(id)}
                        style={[styles.tab, selectat && styles.tabActiv]}
                    >
                        <Icon size={16} color={selectat ? paleta.accent : CULORI_BAZA.textSoft} />
                        <Text style={[styles.text, selectat && styles.textActiv]}>{eticheta}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        padding: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: "rgba(255, 255, 255, 0.88)",
        ...UMBRA_M
    },
    tab: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderRadius: 9
    },
    tabActiv: {
        backgroundColor: CULORI_BAZA.ink
    },
    text: {
        fontWeight: "600",
        fontSize: 14,
        color: CULORI_BAZA.textSoft
    },
    textActiv: {
        color: "#ffffff"
    }
});
