

const passwordBox = document.getElementById('password-box')
const char =  document.getElementById("character");
const num = document.getElementById("number");
const lower = document.getElementById("lowercase");
const upper = document.getElementById("upercase");
const symb = document.getElementById("symbol");
/* Patterns */
const digitPattern=/\d/;
const  lowerPattern=/[a-z]/;
const upperPattern =/[A-Z]/
const symbolPattern = /[@_!_#_$_&_*_]/


function passwordValidator(password){
    if(password.length>=8){
       char.style.color="green"
    }
    else{
        char.style.color="red"
    }

    if(digitPattern.test(password)){
        num.style.color="green"
    }
    else{
        num.style.color="red"
    }

    if(lowerPattern.test(password)){
        lower.style.color="green"
    }
    else{
        lower.style.color="red"
    }
 
    if(upperPattern.test(password)){
      upper.style.color="green"  
    }
    else{
        upper.style.color="red"
    }

    if(symbolPattern.test(password)){
        symb.style.color="green"
    }
    else{
       symb.style.color="red"
    }

   
}

function showBox(){
    passwordBox.style.display = "block"
}

function hideBox(){
    passwordBox.style.display = "none"
}


