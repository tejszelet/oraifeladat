//nem: F vagy M
// cm : 90 - 250 
//kg: 20-400
//életkor: 18-120
export function calculateBMR(suly, magassag, eletkor, nem) {
    //try {
        if( typeof magassag!='number'|| !Number(magassag) || magassag<90 || magassag>250){
            throw new Error('Érvénytelen magasság! (90cm-250cm)')
        }
         if(typeof suly!='number'|| !Number(suly) || suly<20 || suly>400){
            throw new Error('Érvénytelen testsúly! (20kg-400kg)')
        }
         if(typeof eletkor!='number'|| !Number(eletkor) || eletkor<18 || eletkor>120){
            throw new Error('Érvénytelen életkor! (18-120)')
        }
        if(['F','M'].indexOf(nem)==-1){
             throw new Error('Érvénytelen string!')
        }

        let bmr;
        if (nem == "M") {
            bmr = (10 * suly) + (6.25 * magassag) - (5 * eletkor) + 5;
        }
        else {
            bmr = (10 * suly) + (6.25 * magassag) - (5 * eletkor) - 161;
        }
        return Math.round(bmr);
    //} catch (error) {
       // console.log(error.message);
        
//    }

    
}
