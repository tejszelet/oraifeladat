import './style.css'


import { calculateBMI } from './utils/bmi.js'
import { calculateBMR } from './utils/bmr.js'
import { getTDEE } from './utils/tdee.js'
import { renderActivityOptions, renderResult } from './render.js'
import './style.css'
import { tdeeRules } from './rules.js'

renderActivityOptions(tdeeRules)


// BMI számítása
window.handleBMI = function handleBMI(event) {
    event.preventDefault()

    const height = Number(document.getElementById('bmi-height').value)
    const weight = Number(document.getElementById('bmi-weight').value)

    try {
        const result = calculateBMI(height / 100, weight)
        renderResult('bmi-result', `
            <div class="card">
                <img src="./src/images/${result.image}">
                <h3>${result.category}</h3>
                <p style="color: black;">${result.message}</p>
            </div>
            `)
    } catch (error) {
        renderResult('bmi-result', error.message)
    }
}


// BMR számítása
window.handleBMR = function handleBMR(event) {
    event.preventDefault()

    const weight = Number(document.getElementById('bmr-weight').value)
    const height = Number(document.getElementById('bmr-height').value)
    const age = Number(document.getElementById('bmr-age').value)
   const gender = document.querySelector('input[name="gender"]:checked').value

    try {
        const result = calculateBMR(weight, height, age,gender)

        renderResult('bmr-result', `BMR értéked: ${result} kcal`)

        // BMR automatikus átvitele a TDEE mezőbe
        document.getElementById('tdee-bmr').value = result

    } catch (error) {
        renderResult('bmr-result', error.message)
    }
}


// TDEE számítása
window.handleTDEE = function handleTDEE(event) {
    event.preventDefault()

    const bmr = Number(document.getElementById('tdee-bmr').value)
    const activity_id = Number(document.getElementById('activity').value)

    try {
        const result = getTDEE(bmr, activity_id)
        renderResult('tdee-result', `TDEE értéked: ${result.toFixed(0)} kcal`)
    } catch (error) {
        renderResult('tdee-result', error.message)
    }
}
