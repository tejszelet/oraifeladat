import { bmiRules } from "../rules";

export function calculateBMI(height,weight){
     if (typeof height !== 'number' || typeof weight !== 'number') {
        throw new Error('A magasságnak és a súlynak számnak kell lennie!');
    }

    if (height <= 0 || weight <= 0) {
        throw new Error('A magasság és a súly csak pozitív szám lehet!');
    }
    const bmi = Math.round(weight / (height * height) * 10) / 10;
    const obj = bmiRules.find(rule => bmi >= rule.min && bmi < rule.max);
    return {...obj,bmi}
}


//JS-ben a try-catch-ben tudjuk elkapni:
/*
try {
    const result = getCateg('170', 65);
    console.log(result);
} catch (error) {
    console.log(error.message);
}
    */