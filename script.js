document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;

if(name=="" || email=="" || message==""){
document.getElementById("msg").innerHTML="Please fill all fields";
document.getElementById("msg").style.color="red";
}
else{
document.getElementById("msg").innerHTML="Message Sent Successfully";
document.getElementById("msg").style.color="green";
this.reset();
}

});