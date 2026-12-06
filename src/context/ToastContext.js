import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { genereazaId } from "../utils/id";
import { CULORI_BAZA } from "../theme";

const ToastContext = createContext(null);

function ToastItem({ mesaj }) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(14)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: 0, duration: 250, useNativeDriver: true })
        ]).start();
    }, [opacity, translateY]);

    return (
        <Animated.View
            style={[
                styles.toast,
                mesaj.tip === "succes" && styles.toastSucces,
                { opacity, transform: [{ translateY }] }
            ]}
        >
            <Text style={styles.toastText}>{mesaj.text}</Text>
        </Animated.View>
    );
}

export function ToastProvider({ children }) {
    const [mesaje, setMesaje] = useState([]);
    const insets = useSafeAreaInsets();

    const arata = useCallback((text, tip = "info") => {
        const id = genereazaId();
        setMesaje((curente) => [...curente.slice(-2), { id, text, tip }]);
        setTimeout(() => setMesaje((curente) => curente.filter((m) => m.id !== id)), 2600);
    }, []);

    const valoare = useMemo(() => ({ arata }), [arata]);

    return (
        <ToastContext.Provider value={valoare}>
            {children}
            <View pointerEvents="none" style={[styles.container, { bottom: Math.max(20, insets.bottom + 12) }]}>
                {mesaje.map((m) => (
                    <ToastItem key={m.id} mesaj={m} />
                ))}
            </View>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast trebuie folosit în interiorul lui ToastProvider.");
    return context;
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        left: 16,
        right: 16,
        alignItems: "center",
        gap: 8,
        zIndex: 999
    },
    toast: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 10,
        backgroundColor: CULORI_BAZA.ink,
        shadowColor: "#0f1a2e",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 14,
        elevation: 6
    },
    toastSucces: {
        borderLeftWidth: 3,
        borderLeftColor: CULORI_BAZA.heart
    },
    toastText: {
        color: "#ffffff",
        fontWeight: "600",
        fontSize: 14
    }
});
