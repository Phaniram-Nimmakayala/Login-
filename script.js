function login(event) {
    event.preventDefault();
    let username= "srijeevesh123@gmail.com"
    let password= "Jeevesh@143"

    let name= document.getElementById("mail").value;
    let pass= document.getElementById("pin").value;
    if(name===username && pass===password) {
        alert("Login Successful✅")
        window.location.href= "https://phaniram-nimmakayala.github.io/Hostals/";

    }
    else {
        document.getElementById("output").innerHTML= "Invalid E-Mail or Password";
        output.style.color= "red"
    }
    document.getElementById("mail").value= "";
    document.getElementById("pin").value= "";

}