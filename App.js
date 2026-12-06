import { useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { TemaProvider, useTema } from "./src/context/TemaContext";
import { SalvateProvider } from "./src/context/SalvateContext";
import { ToastProvider } from "./src/context/ToastContext";
import NavBar from "./src/components/NavBar";
import SearchPage from "./src/pages/SearchPage";
import SavedPage from "./src/pages/SavedPage";
import AboutPage from "./src/pages/AboutPage";
import { CULORI_BAZA } from "./src/theme";

function Aplicatie() {
    const { paleta } = useTema();
    const [pagina, setPagina] = useState("cauta");
    const scrollRef = useRef(null);

    function navigheaza(nouaPagina) {
        setPagina(nouaPagina);
        scrollRef.current?.scrollTo({ y: 0, animated: true });
    }

    return (
        <View style={styles.app}>
            <StatusBar style="dark" />
            <LinearGradient colors={paleta.gradient} style={StyleSheet.absoluteFill} />
            <NavBar paginaActiva={pagina} onNavigheaza={navigheaza} />
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={styles.continut}
                keyboardShouldPersistTaps="handled"
            >
                {pagina === "cauta" && <SearchPage />}
                {pagina === "salvate" && <SavedPage onNavigheaza={navigheaza} />}
                {pagina === "despre" && <AboutPage />}

                <View style={styles.subsol}>
                    <Text style={styles.subsolText}>Voiaj</Text>
                    <Text style={styles.subsolText}>
                        Prețurile marcate „Date demonstrative“ sunt orientative.
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <TemaProvider>
                <SalvateProvider>
                    <ToastProvider>
                        <Aplicatie />
                    </ToastProvider>
                </SalvateProvider>
            </TemaProvider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    app: {
        flex: 1,
        backgroundColor: "#f5f8fc"
    },
    continut: {
        padding: 16,
        paddingBottom: 48
    },
    subsol: {
        marginTop: 32,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: CULORI_BAZA.border,
        gap: 4
    },
    subsolText: {
        fontSize: 11,
        fontWeight: "500",
        color: CULORI_BAZA.textFaint
    }
});
