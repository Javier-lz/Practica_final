

function checkPhone() {
    let phoneInput=document.getElementsByName("phone")[0];
    let phoneerror=document.getElementsByName("phone")[1];
    console.log(phoneInput.value.length);
    if (phoneInput.value.length <= 0 ){
        phoneerror.innerHTML="El teléfono no puede estar vacío";
        phoneInput.focus();
        return false;
    }
    else if (phoneInput.value.length != 9){
        phoneerror.innerHTML="El teléfono debe tener 9 dígitos";
        phoneInput.focus(); 
        return false;
    }
    else{
        phoneerror.innerHTML="";
        return true;
    }
}

function checkEmail() {
    let emailInput=document.getElementsByName("email")[0];
    let emailerror=document.getElementsByName("email")[1];
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    console.log(emailInput.value);
    console.log(regex.test(emailInput.value));
    if (emailInput.value.length <=0){
        emailerror.innerHTML="El correo no puede estar vacío";
        emailInput.focus(); 
        return false;
    }
    else if (regex.test(emailInput.value) == false){
        emailerror.innerHTML="Correo no válido";
        emailInput.focus();
        return false;

}
    else{
        emailerror.innerHTML="";
        return true;
    }
}

function checkName() {
    let nameInput=document.getElementsByName("name")[0];
    let nameerror=document.getElementsByName("name")[1];
    let words = nameInput.value.split(" ");
    if (nameInput.value.length <=0){
        nameerror.innerHTML="El nombre no puede estar vacío";
        
        nameInput.focus(); 
        return false;
    }
    else if (words.length < 2){
        nameerror.innerHTML="Debe ingresar al menos nombre y apellido";
        nameInput.focus();
        return false;
    }
    else{
        nameerror.innerHTML="";
        return true;
    }



}
function checkDirection() {
    let directionInput=document.getElementsByName("direction")[0];  
    let directionerror=document.getElementsByName("direction")[1];
    let locations = new Set(["calle", "avenida", "plaza", "camino", "paseo"]);
    let words = directionInput.value.toLowerCase().split(" ");
    console.log(words);
    if (directionInput.value.length <=0){
        directionerror.innerHTML="La dirección no puede estar vacía";
        directionInput.focus(); 
        return false;
    }
    else if ((locations.has(words[0])) == false){
        directionerror.innerHTML="La dirección debe comenzar con calle, avenida, plaza, camino o paseo";
        directionInput.focus();
        return false;
}
else{
    directionerror.innerHTML="";
    return true;    
}
}
    
function checkEducation() {
    let educationInputs=document.getElementsByName("education");
    let educationerror=document.querySelector(".error-message[name='education']");
    let isChecked = false; 

    for (let i = 0; i < educationInputs.length-1; i++) {
        if (educationInputs[i].checked) {
            console.log(educationInputs[i].value);
            isChecked = true; 
            break;
        }
}
    if (!isChecked) {
        educationerror.innerHTML="Debe seleccionar un nivel de educación";
    }
    else {
        educationerror.innerHTML="";
    } 
    return isChecked;  

}
function main(){
    const subbut= document.querySelector(".submit-btn");

    subbut.addEventListener('click',(event)=>{
        let ph = checkPhone();
        let dir = checkDirection();
        let em = checkEmail();
        let na = checkName();
        let ed = checkEducation();
        
       if( !(ph && dir && em && na && ed)){
           event.preventDefault(); 
       }
      
        
    });
    
}


document.addEventListener("DOMContentLoaded", main); 
