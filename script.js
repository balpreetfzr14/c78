function validate(e){
  e.preventDefault();
 const email = document.getElementById('email').value;   
 const pass = document.getElementById('password').value;   
 const age = document.getElementById('age').value;   
 const MsgBox = document.getElementById('message'); 
 let messege = '';
 if (email === ''){
    messege = 'Please enter an email';
    MsgBox.style.color = 'red';
 }  
 else if (pass === ""){
    messege = 'please enter a password';
    MsgBox.style.color = "red";
}
else if (age === ""){
    messege = "age must be between 12 and 50.";
    MsgBox.style.color = "red";
}
else{
    messege = "Login successful";
    MsgBox.style.color = "green";
}
MsgBox.innerText = messege;
}