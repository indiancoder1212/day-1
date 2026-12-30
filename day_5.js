function ifempty(value) {
    return (String(value).trim() === '');
}
function ifemail(value) {
    return (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
}

function checksubmit(event) {
    let name = document.getElementById('Username').value;
    if (ifempty(name)) {
        event.preventDefault();
        window.alert('empty name not allowed');
        return;
    }
    let email = document.getElementById("Email").value;
    if (ifempty(email)){
        event.preventDefault();
        window.alert("empty email not allowed");
        return;
    }
    if (!ifemail(email)){
        event.preventDefault();
        window.alert("Enter a valid email");
    }
}
const form = document.getElementById('form');
form.addEventListener('submit', checksubmit);

function darkmode(){
    document.body.classList.toggle("dark_mode");
}
const theme = document.getElementById('theme');
theme.addEventListener('click',darkmode);
