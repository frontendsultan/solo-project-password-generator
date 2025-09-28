const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function password(n){
    let password = "";
    for(let i=0;i<n+1;i++){
         password += characters[Math.floor(Math.random()*91)]
    }
  return password;

}

function generatePasswords(){
    let passwordLength =  Number(document.querySelector('[data-js=password-length]').value);
    let password1 = password(passwordLength);
    let password2 = password(passwordLength);
   document.querySelector('[data-js=password-first]').textContent = password1;
    document.querySelector('[data-js=password-second]').textContent = password2;
    // console.log(passwordLength);
}


