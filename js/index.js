document.getElementById('donate-btn').addEventListener('click', function () {
    const inputBalance = getInputValueById('doneat-input-value');
    const inputInnerTextBalance = getInnerTextValue('nav-amount');
    const donateFSDBalance = getInnerTextValue('donetion-total-amount');

    if (isNaN(inputBalance)) {
        alert('Invalid Amount');
        return;
    }
    if (inputBalance <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    if (inputBalance > inputInnerTextBalance) {
        alert('Not enough balance');
        return;
    }
    const donatePay = inputInnerTextBalance - inputBalance;
    document.getElementById('nav-amount').innerText = donatePay;

    const totalAmount = inputBalance + donateFSDBalance
    document.getElementById('donetion-total-amount').innerText = totalAmount;
    document.getElementById('doneat-input-value').value = "";

    const donateHistory = document.createElement('div');
    donateHistory.innerHTML = `
        <div class="bg-white p-3 rounded-lg shadow mt-3">
             <h1 class="text-2xl font-bold">
                ${inputBalance} Tk Donate for Flood at Noakhali, Bangladesh
             </h1>
             <p class="text-sm mt-2">
                Date: ${new Date().toLocaleString()}
            </p>
         </div>`
         const historyAddNow = document.getElementById('donete-history')
         historyAddNow.appendChild(donateHistory)
});

document.getElementById('donate-btn2').addEventListener('click', function () {
    const inputBalance2 = getInputValueById('doneat-input-value2');
    const inputInnerTextBalance2 = getInnerTextValue('nav-amount');
    const donateFSDBalance2 = getInnerTextValue('donetion-total-amount2');

    if (isNaN(inputBalance2)) {
        alert('Invalid Amount');
        return;
    }
    if (inputBalance2 <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    if (inputBalance2 > inputInnerTextBalance2) {
        alert('Not enough balance');
        return;
    }
    const donatePayAmount = inputInnerTextBalance2 - inputBalance2;
    document.getElementById('nav-amount').innerHTML = donatePayAmount;

    const totalAmount = inputBalance2 + donateFSDBalance2;
    document.getElementById('donetion-total-amount2').innerText = totalAmount;
    document.getElementById('doneat-input-value2').value = ''

    const donateHistory = document.createElement('div')
    donateHistory.innerHTML = `
       <div class="bg-white p-3 rounded-lg shadow mt-3">
            <h1 class="text-2xl font-bold">
                ${inputBalance2} Tk Donate for Flood Relief in Feni,Bangladesh
            </h1>
             <p class="text-sm mt-2">
                Date: ${new Date().toLocaleString()}
            </p>
        </div>
    `
    const historyAddNow = document.getElementById('donete-history');
    historyAddNow.appendChild(donateHistory)
});

document.getElementById('donate-btn3').addEventListener('click', function () {
    const inputBalance3 = getInputValueById('doneat-input-value3');
    const inputInnerTextBalance3 = getInnerTextValue('nav-amount');
    const donateFSDBalance3 = getInnerTextValue('donetion-total-amount3');

    if (isNaN(inputBalance3)) {
        alert('Invalid Amount');
        return;
    }
    if (inputBalance3 <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    if (inputBalance3 > inputInnerTextBalance3) {
        alert('Not enough balance');
        return;
    }
    const donatePayAmount = inputInnerTextBalance3 - inputBalance3;
    document.getElementById('nav-amount').innerText = donatePayAmount;

    const totalAmount = inputBalance3 + donateFSDBalance3;
    document.getElementById('donetion-total-amount3').innerText = totalAmount;
    document.getElementById('doneat-input-value3').value = ''

    const donateHistory = document.createElement('div')

    donateHistory.innerHTML = `
       <div class="bg-white p-3 rounded-lg shadow mt-3">
            <h1 class="text-2xl font-bold">
                ${inputBalance3} Tk Donated for Flood Relief in Feni, Bangladesh
            </h1>
             <p class="text-sm mt-2">
                Date: ${new Date().toLocaleString()}
            </p>
        </div>
    `
    const historyAddNow = document.getElementById('donete-history')
    historyAddNow.appendChild(donateHistory)
})

// const donaetionButton = document.getElementById('donetion-btn');
// const historyButton = document.getElementById('history-btn');

// donaetionButton.addEventListener('click', function () {
//     donaetionButton.classList.add(
//         'bg-indigo-600',
//         'bg-lime-300',
//         'text-white',
//         'hover:bg-indigo-700',
//         'hover:bg-lime-400'
//     )
//     historyButton.classList.remove(
//         'bg-indigo-600',
//         'bg-lime-300',
//         'text-white',
//         'hover:bg-indigo-700',
//         'hover:bg-lime-400'
//     )
//     document.getElementById('donete-history').classList.add('hidden')

//     document.getElementById('donete-container').classList.remove('hidden');

// })

// historyButton.addEventListener('click', function () {

//     historyButton.classList.add(
//         'bg-indigo-600',
//         'bg-lime-300',
//         'text-white',
//         'hover:bg-indigo-700',
//         'hover:bg-lime-400'
//     )
//     donaetionButton.classList.remove(
//         'bg-indigo-600',
//         'bg-lime-300',
//         'text-white',
//         'hover:bg-indigo-700',
//         'hover:bg-lime-400'
//     )
//     document.getElementById('donete-container').classList.add('hidden');
//     document.getElementById('donete-history').classList.remove('hidden')
// })

const donaetionButton = document.getElementById('donetion-btn');
const historyButton = document.getElementById('history-btn');

function activeButton(activeBtn, inactiveBtn) {
    activeBtn.classList.add(
        'bg-indigo-600',
        'bg-lime-300',
        'text-white',
        'hover:bg-indigo-700',
        'hover:bg-lime-400'
    );

    inactiveBtn.classList.remove(
        'bg-indigo-600',
        'bg-lime-300',
        'text-white',
        'hover:bg-indigo-700',
        'hover:bg-lime-400'
    );
}

donaetionButton.addEventListener('click', function () {
    activeButton(donaetionButton, historyButton);
    toggleSection('donete-container', 'donete-history');
});

historyButton.addEventListener('click', function () {
    activeButton(historyButton, donaetionButton);
    toggleSection('donete-history', 'donete-container');
});