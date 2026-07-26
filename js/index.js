document.getElementById('donate-btn').addEventListener('click', function () {

    const inputBalance = getInputValueById('doneat-input-value');
    const inputInnerTextBalance = getInnerTextValue('nav-amount');
    const donateFSDBalance = getInnerTextValue('donetion-total-amount');

    const donatePay = inputInnerTextBalance - inputBalance;
    document.getElementById('nav-amount').innerText = donatePay;

    const totalAmount = inputBalance + donateFSDBalance
    document.getElementById('donetion-total-amount').innerText = totalAmount;
    document.getElementById('doneat-input-value').value = "";
});

document.getElementById('donate-btn2').addEventListener('click', function () {
    const inputBalance2 = getInputValueById('doneat-input-value2');
    const inputInnerTextBalance2 = getInnerTextValue('nav-amount');
    const donateFSDBalance2 = getInnerTextValue('donetion-total-amount2');

    const donatePayAmount = inputInnerTextBalance2 - inputBalance2;
    document.getElementById('nav-amount').innerHTML = donatePayAmount;

    const totalAmount = inputBalance2 +  donateFSDBalance2;
    document.getElementById('donetion-total-amount2').innerText = totalAmount
});

