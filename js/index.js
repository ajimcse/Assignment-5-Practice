const doneatButton = document.getElementById('donate-btn').addEventListener('click', function () {
    const navAmount = parseFloat(document.getElementById('nav-amount').innerText)
    const doneateInputvalue = parseFloat(document.getElementById('doneat-input-value').value)

    const donatePay = navAmount - doneateInputvalue;
    document.getElementById('nav-amount').innerText = donatePay;

    const donetionTotalAmount = parseFloat(document.getElementById('donetion-total-amount').innerText)
    const totalAmount = doneateInputvalue + donetionTotalAmount
    document.getElementById('donetion-total-amount').innerText = totalAmount

})

const doneatButton2 = document.getElementById('donate-btn2').addEventListener('click', function () {




})