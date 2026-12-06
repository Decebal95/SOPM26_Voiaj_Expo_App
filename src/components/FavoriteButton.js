import { useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";
import { IconInima } from "./Icons";
import { CULORI_BAZA } from "../theme";

export default function FavoriteButton({ salvat, onClick }) {
    const scale = useRef(new Animated.Value(1)).current;

    function apasa() {
        Animated.sequence([
            Animated.timing(scale, { toValue: 0.85, duration: 90, useNativeDriver: true }),
            Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true })
        ]).start();
        onClick();
    }

    return (
        <Pressable
            onPress={apasa}
            style={[styles.buton, salvat && styles.butonActiv]}
            accessibilityRole="button"
            accessibilityLabel={salvat ? "Scoate din Favorite" : "Salvează în Favorite"}
        >
            <Animated.View style={{ transform: [{ scale }] }}>
                <IconInima
                    umplut={salvat}
                    size={19}
                    color={salvat ? CULORI_BAZA.heart : CULORI_BAZA.textFaint}
                />
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    buton: {
        width: 42,
        height: 42,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: CULORI_BAZA.borderStrong,
        backgroundColor: CULORI_BAZA.surface,
        alignItems: "center",
        justifyContent: "center"
    },
    butonActiv: {
        borderColor: "rgba(214, 52, 90, 0.4)",
        backgroundColor: "rgba(214, 52, 90, 0.05)"
    }
});
