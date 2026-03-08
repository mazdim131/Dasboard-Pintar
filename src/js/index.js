let showUsername = document.getElementById('showUsername');
let currentUsername = localStorage.getItem('myUser');


function inputUsername() {
    let newValue = prompt("Masukkan Username:");

    if (newValue) {
        localStorage.setItem('myUser', newValue);
        currentUsername = newValue;
        render();
    }
}


function teksLarge() {
    showUsername.style.fontSize = "30px";
    showUsername.style.transition = "0.3s ease-in-out";
}

function teksSmall() {
    showUsername.style.fontSize = "21px"
    showUsername.style.transition = "0.3s ease-in-out"
}


