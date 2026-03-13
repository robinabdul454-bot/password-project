// This function checks the strength of the password
function checkPassword(input){
    // Get the password value typed by the user
    var password = input.value;
    // Variable used to store the strength score
    var strength = 0;
    // Check if the password length is atleast 8 characters
    if(password.length >= 8){
        strength = strength + 1;
    }
    // Check if the password contains a capital letter
    if(/[A-Z]/.test(password)){
        strength = strength + 1;
    }
    //Check if the password contains a number
    if(/[0-9]/.test(password)){
        strength = strength + 1;
    }
    //Check if the password contains a special character
    if(/[!@#$%^&*]/.test(password)){
        strength = strength + 1;
    }
    // Display the password strength
    if(strength <= 1){
        message.innerHTML = "Hio password iko chini";
    }
    else if(strength == 2){
        message.innerHTML = "Iko fiti lakini ongeza power joh"
    }
    else{
        message.innerHTML = "Hii password iko fiti mbaya"
    }
}
