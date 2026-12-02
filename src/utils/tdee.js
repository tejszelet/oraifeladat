import { tdeeRules } from "../rules";


export function getTDEE(bmi, activity_id) {

    // Hiányzó paraméterek ellenőrzése
    if (bmi === undefined  || bmi === null 
        || activity_id === undefined  || activity_id === null) {
        throw new Error('Hiányos paraméterlista!');
    }

    // Típus és érték ellenőrzése
    if (
        typeof bmi !== 'number' ||
        !Number.isFinite(bmi) ||
        bmi <= 0 ||
        typeof activity_id !== 'number' ||
        !Number.isInteger(activity_id)
    ) {
        throw new Error('Hibás paraméterek!');
    }

    // Aktivitási kategória ellenőrzése
    const userCateg = tdeeRules.find(obj => obj.id === activity_id);

    if (!userCateg) {
        throw new Error('Hibás értékek!');
    }

    // TDEE kiszámítása
    return bmi * userCateg.factor;
}