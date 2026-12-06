export function normalizeaza(text = "") {
    return String(text)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

export function formateazaNumar(valoare, zecimale = 0) {
    const num = Number(valoare) || 0;
    const [intreg, frac] = num.toFixed(zecimale).split(".");
    const intregCuPuncte = intreg.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return zecimale > 0 ? `${intregCuPuncte},${frac}` : intregCuPuncte;
}

export function formateazaDurata(minute) {
    const h = Math.floor(minute / 60);
    const m = minute % 60;
    return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}
