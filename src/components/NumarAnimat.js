import { useEffect, useRef, useState } from "react";
import { Animated, Text } from "react-native";
import { formateazaNumar } from "../utils/text";

export default function NumarAnimat({ valoare, zecimale = 0, style }) {
    const [afisat, setAfisat] = useState(valoare);
    const anim = useRef(new Animated.Value(valoare)).current;

    useEffect(() => {
        const listener = anim.addListener(({ value }) => {
            setAfisat(value);
        });
        Animated.timing(anim, {
            toValue: valoare,
            duration: 650,
            useNativeDriver: false
        }).start();
        return () => anim.removeListener(listener);
    }, [valoare, anim]);

    return <Text style={style}>{formateazaNumar(afisat, zecimale)}</Text>;
}
