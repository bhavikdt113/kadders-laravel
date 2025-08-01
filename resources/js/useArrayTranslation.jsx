import { useTranslation } from "react-i18next";

export function useArrayTranslation(key) {
    const { t } = useTranslation();
    const raw = t(key, { returnObjects: true });
    return Array.isArray(raw) ? raw : [];
}
