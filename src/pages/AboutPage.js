import { StyleSheet, Text, View } from "react-native";
import { IconAvion, IconGlob, IconInima, IconInversare } from "../components/Icons";
import { useTema } from "../context/TemaContext";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const CARTI = [
    {
        Icon: IconAvion,
        titlu: "Caută",
        text: "Zboruri din România spre orice oraș, cazări pe nopți și mașini pe zile. Sortezi și filtrezi după preț."
    },
    {
        Icon: (props) => <IconInima umplut {...props} />,
        titlu: "Salvează",
        text: "Ofertele salvate rămân pe telefon (AsyncStorage) și se adună într-un buget estimat pe pagina Favorite."
    },
    {
        Icon: IconGlob,
        titlu: "Descoperă",
        text: "Zarul alege o destinație la întâmplare și completează automat formularul de căutare."
    },
    {
        Icon: IconInversare,
        titlu: "Compară",
        text: "Fiecare tip de căutare are paleta lui cromatică și opțiuni de filtrare dedicate."
    }
];

const DATE = [
    ["Zboruri", "Kiwi.com prin RapidAPI, dacă există cheie în .env; altfel date demonstrative"],
    ["Cazări", "Booking.com prin RapidAPI, cu aceeași regulă"],
    ["Mașini", "Date demonstrative"],
    ["Poze", "Fotografii Unsplash; dacă una nu se încarcă, apare un înlocuitor neutru"],
    ["Curs valutar", "Frankfurter (cursul Băncii Centrale Europene), fără cheie"]
];

export default function AboutPage() {
    const { paleta } = useTema();

    return (
        <View style={styles.pagina}>
            <View style={styles.erou}>
                <Text style={styles.eyebrow}>DESPRE</Text>
                <Text style={styles.titlu}>
                    Drum, pat și volan, <Text style={{ color: paleta.accent }}>într-un loc.</Text>
                </Text>
            </View>

            <View style={styles.carti}>
                {CARTI.map(({ Icon, titlu, text }) => (
                    <View key={titlu} style={styles.carte}>
                        <View style={[styles.carteIcon, { backgroundColor: paleta.accentSoft }]}>
                            <Icon size={18} color={paleta.accent} />
                        </View>
                        <Text style={styles.carteTitlu}>{titlu}</Text>
                        <Text style={styles.carteText}>{text}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.tabel}>
                <Text style={styles.tabelTitlu}>De unde vin datele</Text>
                {DATE.map(([termen, descriere]) => (
                    <View key={termen} style={styles.tabelRand}>
                        <Text style={styles.tabelTermen}>{termen}</Text>
                        <Text style={styles.tabelDescriere}>{descriere}</Text>
                    </View>
                ))}
            </View>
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
    carti: {
        gap: 12
    },
    carte: {
        padding: 18,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        gap: 6,
        ...UMBRA_M
    },
    carteIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 4
    },
    carteTitlu: {
        fontWeight: "700",
        fontSize: 17,
        color: CULORI_BAZA.text
    },
    carteText: {
        fontSize: 14,
        lineHeight: 20,
        color: CULORI_BAZA.textSoft
    },
    tabel: {
        padding: 18,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.panel,
        gap: 10,
        ...UMBRA_M
    },
    tabelTitlu: {
        fontWeight: "700",
        fontSize: 17,
        color: CULORI_BAZA.text,
        marginBottom: 2
    },
    tabelRand: {
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: CULORI_BAZA.border,
        gap: 3
    },
    tabelTermen: {
        fontWeight: "700",
        fontSize: 14,
        color: CULORI_BAZA.text
    },
    tabelDescriere: {
        fontSize: 13,
        lineHeight: 19,
        color: CULORI_BAZA.textSoft
    }
});
