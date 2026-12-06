import { useState } from "react";
import { Image, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import NumarAnimat from "./NumarAnimat";
import FavoriteButton from "./FavoriteButton";
import { IconAvion, IconMasina, IconPat, IconSageata } from "./Icons";
import { useTema } from "../context/TemaContext";
import { CULORI_BAZA, UMBRA_M } from "../theme";

const TEXTE = {
    zboruri: { eticheta: "PREȚ / PERSOANĂ", verb: "Vezi oferta" },
    cazari: { eticheta: "TOTAL CAZARE", verb: "Rezervă" },
    masini: { eticheta: "TOTAL ÎNCHIRIERE", verb: "Închiriază" }
};

function Imagine({ src, style, rezerva }) {
    const [esuat, setEsuat] = useState(!src);
    if (esuat) return rezerva;
    return <Image source={{ uri: src }} style={style} onError={() => setEsuat(true)} />;
}

function Sticker({ text, inline = false, paleta }) {
    if (!text) return null;
    return (
        <View
            style={[
                styles.sticker,
                inline
                    ? { position: "relative", top: 0, left: 0, backgroundColor: paleta.accentSoft }
                    : styles.stickerOverlay
            ]}
        >
            <Text style={[styles.stickerText, { color: paleta.accentDark }]}>{text}</Text>
        </View>
    );
}

function ContinutZbor({ r, sticker, paleta }) {
    const e = r.extra;
    const insigna = (
        <View style={[styles.logoComp, { backgroundColor: e.culoare ?? paleta.accent }]}>
            <Text style={styles.logoCompText}>{e.cod ?? "✈"}</Text>
        </View>
    );

    return (
        <View style={styles.zbor}>
            <View style={styles.zborCompanie}>
                <Imagine src={r.imagine} style={styles.zborLogo} rezerva={insigna} />
                <Text style={styles.companieNume}>{e.companie}</Text>
                <View style={styles.cip}>
                    <Text style={styles.cipText}>{e.nrZbor}</Text>
                </View>
                <Sticker text={sticker} inline paleta={paleta} />
            </View>

            <View style={styles.zborTraseu}>
                <View style={styles.zborCapat}>
                    <Text style={styles.cod}>{e.deLa}</Text>
                    <Text style={styles.ora}>{e.plecare}</Text>
                    <Text style={styles.orasMic} numberOfLines={1}>
                        {e.orasDin}
                    </Text>
                </View>

                <View style={styles.zborLinie}>
                    <Text style={styles.durata}>{e.durata}</Text>
                    <View style={styles.linieWrap}>
                        <View style={styles.liniePunctata} />
                        <View style={{ transform: [{ rotate: "90deg" }] }}>
                            <IconAvion size={15} color={paleta.accent} />
                        </View>
                    </View>
                    <View style={[styles.escala, e.escale === "Direct" && styles.escalaDirect]}>
                        <Text style={[styles.escalaText, e.escale === "Direct" && styles.escalaDirectText]}>
                            {e.escale}
                        </Text>
                    </View>
                </View>

                <View style={[styles.zborCapat, { alignItems: "flex-end" }]}>
                    <Text style={styles.cod}>{e.panaLa}</Text>
                    <Text style={styles.ora}>{e.sosire}</Text>
                    <Text style={styles.orasMic} numberOfLines={1}>
                        {e.orasCatre}
                    </Text>
                </View>
            </View>
        </View>
    );
}

function ContinutStandard({ r, sticker, paleta }) {
    const Icon = r.tip === "cazari" ? IconPat : IconMasina;
    const inlocuitor = (
        <View style={[styles.inlocuitor, { backgroundColor: paleta.accentSoft }]}>
            <Icon size={28} color={paleta.accent} />
        </View>
    );

    return (
        <View style={styles.standardWrap}>
            <View style={styles.media}>
                <Imagine src={r.imagine} style={styles.poza} rezerva={inlocuitor} />
                <Sticker text={sticker} paleta={paleta} />
            </View>
            <View style={styles.corp}>
                <Text style={styles.titluCard}>{r.titlu}</Text>
                {r.subtitlu && <Text style={styles.subtitluCard}>{r.subtitlu}</Text>}
                <View style={styles.cipuri}>
                    {r.extra?.nota && (
                        <View style={[styles.cip, styles.cipNota]}>
                            <Text style={styles.cipNotaText}>★ {r.extra.nota}</Text>
                        </View>
                    )}
                    {r.detalii?.map((detaliu) => (
                        <View key={detaliu} style={styles.cip}>
                            <Text style={styles.cipText}>{detaliu}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
}

export default function ResultCard({ rezultat, salvat, onComutaSalvat, sticker }) {
    const { paleta } = useTema();
    const texte = TEXTE[rezultat.tip] ?? TEXTE.zboruri;

    function deschideLink() {
        if (rezultat.link) Linking.openURL(rezultat.link).catch(() => {});
    }

    return (
        <View style={styles.card}>
            <View style={styles.principal}>
                {rezultat.tip === "zboruri" ? (
                    <ContinutZbor r={rezultat} sticker={sticker} paleta={paleta} />
                ) : (
                    <ContinutStandard r={rezultat} sticker={sticker} paleta={paleta} />
                )}
            </View>

            <View style={styles.cotor}>
                <View style={styles.pretBox}>
                    <Text style={styles.pretEticheta}>{texte.eticheta}</Text>
                    <View style={styles.pretRand}>
                        <NumarAnimat valoare={rezultat.pret} style={styles.pretValoare} />
                        <Text style={styles.pretMoneda}>{rezultat.moneda}</Text>
                    </View>
                    {rezultat.pretUnitar && <Text style={styles.pretUnitar}>{rezultat.pretUnitar}</Text>}
                </View>

                <View style={styles.actiuni}>
                    <Pressable
                        onPress={deschideLink}
                        style={({ pressed }) => [
                            styles.butonLink,
                            { backgroundColor: pressed ? paleta.accentDark : paleta.accent }
                        ]}
                    >
                        <Text style={styles.butonLinkText}>{texte.verb}</Text>
                        <IconSageata size={15} color="#ffffff" />
                    </Pressable>
                    <FavoriteButton salvat={salvat} onClick={onComutaSalvat} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: CULORI_BAZA.surface,
        overflow: "hidden",
        ...UMBRA_M
    },
    principal: {
        padding: 16
    },
    zbor: {
        gap: 14
    },
    zborCompanie: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8
    },
    zborLogo: {
        width: 30,
        height: 30,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border,
        backgroundColor: "#ffffff"
    },
    logoComp: {
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center"
    },
    logoCompText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 11
    },
    companieNume: {
        fontWeight: "700",
        fontSize: 15,
        color: CULORI_BAZA.text
    },
    zborTraseu: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10
    },
    zborCapat: {
        gap: 2,
        minWidth: 64
    },
    cod: {
        fontWeight: "700",
        fontSize: 22,
        color: CULORI_BAZA.text
    },
    ora: {
        fontWeight: "600",
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    orasMic: {
        maxWidth: 85,
        fontSize: 12,
        color: CULORI_BAZA.textFaint
    },
    zborLinie: {
        flex: 1,
        alignItems: "center",
        gap: 5
    },
    durata: {
        fontSize: 11,
        fontWeight: "600",
        color: CULORI_BAZA.textSoft
    },
    linieWrap: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    liniePunctata: {
        position: "absolute",
        left: 0,
        right: 0,
        height: 1,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: CULORI_BAZA.borderStrong
    },
    escala: {
        paddingVertical: 2,
        paddingHorizontal: 7,
        borderRadius: 5,
        backgroundColor: "rgba(15, 26, 46, 0.05)"
    },
    escalaDirect: {
        backgroundColor: CULORI_BAZA.successSoft
    },
    escalaText: {
        fontSize: 11,
        fontWeight: "600",
        color: CULORI_BAZA.textSoft
    },
    escalaDirectText: {
        color: CULORI_BAZA.success
    },
    standardWrap: {
        gap: 12
    },
    media: {
        width: "100%",
        height: 165,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: CULORI_BAZA.field
    },
    poza: {
        width: "100%",
        height: "100%",
        resizeMode: "cover"
    },
    inlocuitor: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    corp: {
        gap: 5
    },
    titluCard: {
        fontWeight: "700",
        fontSize: 17,
        color: CULORI_BAZA.text
    },
    subtitluCard: {
        fontSize: 13,
        color: CULORI_BAZA.textSoft
    },
    cipuri: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
        marginTop: 4
    },
    cip: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: CULORI_BAZA.border
    },
    cipText: {
        fontSize: 11,
        fontWeight: "600",
        color: CULORI_BAZA.textSoft
    },
    cipNota: {
        borderColor: "transparent",
        backgroundColor: CULORI_BAZA.ink
    },
    cipNotaText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#ffffff"
    },
    sticker: {
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 6
    },
    stickerOverlay: {
        position: "absolute",
        top: 8,
        left: 8,
        backgroundColor: "rgba(255, 255, 255, 0.94)"
    },
    stickerText: {
        fontWeight: "700",
        fontSize: 11
    },
    cotor: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: 16,
        borderTopWidth: 1,
        borderStyle: "dashed",
        borderTopColor: CULORI_BAZA.borderStrong,
        backgroundColor: "rgba(243, 245, 249, 0.45)"
    },
    pretBox: {
        gap: 2
    },
    pretEticheta: {
        fontSize: 10,
        fontWeight: "600",
        letterSpacing: 1,
        color: CULORI_BAZA.textFaint
    },
    pretRand: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: 5
    },
    pretValoare: {
        fontWeight: "700",
        fontSize: 24,
        color: CULORI_BAZA.text
    },
    pretMoneda: {
        fontWeight: "600",
        fontSize: 12,
        color: CULORI_BAZA.textSoft
    },
    pretUnitar: {
        fontSize: 12,
        color: CULORI_BAZA.textFaint
    },
    actiuni: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    butonLink: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingVertical: 11,
        paddingHorizontal: 14,
        borderRadius: 10
    },
    butonLinkText: {
        color: "#ffffff",
        fontWeight: "700",
        fontSize: 14
    }
});
