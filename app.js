const STORAGE_KEY = "web3_prequiz";

const $ = (selector) => document.querySelector(selector);

const btnFocus = $("#btnFocus");
const formRegistro = $("#formRegistro");

const btnPrimary = $("#btnPrimary");

btnFocus.addEventListener("click", (e)=> {
    e.preventDefault();
    $("#email")?.focus();
});

formRegistro.addEventListener("submit", (e)=> {
    e.preventDefault();
    //if()

    //???
});


/*

const items = [hola, hola];
function saveItems(items){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(items));
}

*/