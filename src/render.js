export function renderActivityOptions(rules){
    const optionString=rules.map(obj=>
        `
         <option value=${obj.id}>${obj.activity}</option>
        `
    ).join('')
    document.getElementById('activity').innerHTML+=optionString
}

export function renderResult(id, message) {
    document.getElementById(id).textContent = message
}
