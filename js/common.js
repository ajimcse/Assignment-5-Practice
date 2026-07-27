function getInputValueById(id) {
    const inputBalance = parseFloat(document.getElementById(id).value)
    return inputBalance;
}

function getInnerTextValue(id) {
    const inputTextBalance = parseFloat(document.getElementById(id).innerText)
    return inputTextBalance;
}

function toggleSection (showId, hideId){
   document.getElementById(showId).classList.remove('hidden')
   document.getElementById(hideId).classList.add('hidden')
}