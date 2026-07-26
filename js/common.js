function getInputValueById(id) {
    const inputBalance = parseFloat(document.getElementById(id).value)
    return inputBalance;
}

function getInnerTextValue(id) {
    const inputTextBalance = parseFloat(document.getElementById(id).innerText)
    return inputTextBalance;
}