alert("Welcome to Smart User Validator");
let company = prompt("Enter Company Name");
console.log("%cSmart User Validator Loaded",
"color:green;font-size:18px;font-weight:bold;");
console.log(`Company : ${company}`);
function validateUser(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;
    if(!username.trim()){
        alert("Username is Required.");
        return;
    }
    if(!password.trim()){
        alert("Password is Required.");
        return;
    }
    let trimName = username.trim();
    if(trimName.length < 5){
        alert("Username must be at least 5 characters long.");
        return;
    }
    if(trimName.indexOf(" ") !== -1){
        alert("Username cannot contain spaces.");
        return;
    }
    if(password.length < 8){
        alert("Password must contain at least 8 characters.");
        return;
    }
    if(password.indexOf("@")==-1 && password.indexOf("#")==-1){
        alert("Password must contain @ or #");
        return;
    }
    document.getElementById("welcome").innerHTML=
    `Welcome <b>${trimName}</b> to <b>${company}</b>`;
    document.getElementById("trim").innerHTML=
    `Trim : ${trimName}`;
    document.getElementById("upper").innerHTML=
    `Upper Case : ${trimName.toUpperCase()}`;
    document.getElementById("lower").innerHTML=
    `Lower Case : ${trimName.toLowerCase()}`;
    document.getElementById("slice").innerHTML=
    `First 5 Characters : ${trimName.slice(0,5)}`;
    document.getElementById("replace").innerHTML=
    `Replace : ${trimName.replace("a","@")}`;
    document.getElementById("repeat").innerHTML=
    `Repeat : ${trimName.repeat(2)}`;
    document.getElementById("index").innerHTML=
    `Index of 'a' : ${trimName.indexOf("a")}`;
    document.getElementById("chain").innerHTML=
    `Method Chaining : ${trimName.trim().toUpperCase().slice(0,5)}`;
    let original = trimName;
    original.toUpperCase();
    document.getElementById("immutability").innerHTML=
    `Original String : ${original}`;
    console.log("Original :",original);
    original = original.toUpperCase();
    console.log("Changed :",original);
    if(username){
        document.getElementById("truthy").innerHTML =
        "Username Status : Truthy ✅";
    }
    else{
        document.getElementById("truthy").innerHTML =
        "Username Status : Falsy ❌";
    }
    let access = "";
    switch(role){
        case "Intern":
            access = "Basic Access";
            break;
        case "Developer":
            access = "Developer Access";
            break;
        case "Manager":
            access = "Manager Access";
            break;
        case "HR":
            access = "HR Access";
            break;
        default:
            access = "No Access";
    }
    document.getElementById("access").innerHTML =
    `Role : ${role} | Access : ${access}`;
    let card = document.querySelector(".container");
    card.style.border = "5px solid green";
    console.table({
        Company : company,
        Username : trimName,
        Password : password,
        Role : role,
        Access : access
    });
    console.log(`Welcome ${trimName}`);
    console.log(`Role : ${role}`);
    console.log(`Access : ${access}`);
    document.getElementById("resetBtn").style.display = "block";
}
function resetData(){
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("role").selectedIndex = 0;
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("trim").innerHTML = "";
    document.getElementById("upper").innerHTML = "";
    document.getElementById("lower").innerHTML = "";
    document.getElementById("slice").innerHTML = "";
    document.getElementById("replace").innerHTML = "";
    document.getElementById("repeat").innerHTML = "";
    document.getElementById("index").innerHTML = "";
    document.getElementById("chain").innerHTML = "";
    document.getElementById("immutability").innerHTML = "";
    document.getElementById("truthy").innerHTML = "";
    document.getElementById("access").innerHTML = "";
    document.getElementById("resetBtn").style.display = "none";
    document.querySelector(".container").style.border = "none";
}
function darkMode(){
    document.body.classList.toggle("dark");
}