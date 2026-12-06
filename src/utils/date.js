const doi = (n) => String(n).padStart(2, "0");

export function dataAzi(acum = new Date()) {
    return `${acum.getFullYear()}-${doi(acum.getMonth() + 1)}-${doi(acum.getDate())}`;
}

export function adaugaZile(dataText, zile) {
    const [a, l, z] = dataText.split("-").map(Number);
    const d = new Date(a, l - 1, z + zile);
    return dataAzi(d);
}

const LUNI_RO = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
const ZILE_RO = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];

export function dataLizibila(dataText, optiuni = { weekday: "long", day: "numeric", month: "long" }) {
    if (!dataText) return "";
    const [a, l, z] = dataText.split("-").map(Number);
    const d = new Date(a, l - 1, z);
    try {
        return new Intl.DateTimeFormat("ro-RO", optiuni).format(d);
    } catch {
        const ziSapt = ZILE_RO[d.getDay()];
        const luna = LUNI_RO[d.getMonth()];
        return optiuni.weekday ? `${ziSapt}, ${z} ${luna}` : `${z} ${luna}`;
    }
}
