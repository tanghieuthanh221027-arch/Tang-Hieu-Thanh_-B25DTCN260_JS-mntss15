const infor = [];

const email = document.getElementById("email");
const password = document.getElementById("pass");
const rePassword = document.getElementById("re-pass");

function showInfor() {
    let emailInput = email.value;
    let passwordInput = password.value;
    let rePasswordInput = rePassword.value;

    let obj = {
        email : emailInput,
        password : passwordInput,
        rePassword : rePasswordInput,
    }

    infor.push(obj);
    console.log(infor);
}
showInfor();