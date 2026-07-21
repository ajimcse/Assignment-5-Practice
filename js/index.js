const doneatButton = document.getElementById('donate-btn').addEventListener('click', function () {


    const navAmount = parseFloat(document.getElementById('nav-amount').innerText)
    const doneateInputvalue = parseFloat(document.getElementById('doneat-input-value').value)


    if (isNaN(doneateInputvalue)) {
        alert("Invalid Amount");
        return;
    }
    if (doneateInputvalue <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    if (doneateInputvalue > navAmount) {
        alert("Not enough balance");
        return;
    }
    const donatePay = navAmount - doneateInputvalue;
    document.getElementById('nav-amount').innerText = donatePay;

    const donetionTotalAmount = parseFloat(document.getElementById('donetion-total-amount').innerText)

    const totalAmount = doneateInputvalue + donetionTotalAmount
    document.getElementById('donetion-total-amount').innerText = totalAmount;
    document.getElementById('doneat-input-value').value = "";
    const doneteHirstoryItem = document.createElement('div');

    doneteHirstoryItem.innerHTML = `
    <div class="bg-white p-3 rounded-lg shadow mt-3">
      <h1  class="text-2xl font-bold">
            ${doneateInputvalue}Taka is Donate for Flood Relief in Feni,Bangladesh </h1>
        
   <p class="text-sm">${new Date().toLocaleString()}</p>
     <div>
 `;

    const historyContainer = document.getElementById('donete-history');

    historyContainer.appendChild(doneteHirstoryItem);

})

const doneatButton2 = document.getElementById('donate-btn2').addEventListener('click', function () {
    const navAmount2 = parseFloat(document.getElementById('nav-amount').innerText)

    const doneateInputvalue2 = parseFloat(document.getElementById('doneat-input-value2').value);
    const donatePay2 = navAmount2 - doneateInputvalue2;
    if (isNaN(doneateInputvalue2)) {
        alert("Invalid Amount");
        return;
    }
    if (doneateInputvalue2 <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    if (doneateInputvalue2 > navAmount2) {
        alert("Not enough balance");
        return;
    }

    document.getElementById('nav-amount').innerText = donatePay2;

    const donetionTotalAmount2 = parseFloat(document.getElementById('donetion-total-amount2').innerText);
    const totalAmount2 = doneateInputvalue2 + donetionTotalAmount2;
    document.getElementById('donetion-total-amount2').innerText = totalAmount2;
    document.getElementById('doneat-input-value2').value = ""

    const doneteHirstoryItem = document.createElement('div');

    doneteHirstoryItem.innerHTML = `
    <div class="bg-white p-3 rounded-lg shadow mt-3">
      <h1  class="text-2xl font-bold">
            ${doneateInputvalue2}Taka is Donate for Flood at Noakhali, Bangladesh</h1>
        
   <p class="text-sm">${new Date().toLocaleString()}</p>
     <div>
 `;

    const historyContainer = document.getElementById('donete-history');

    historyContainer.appendChild(doneteHirstoryItem);


})
const doneatButton3 = document.getElementById('donate-btn3').addEventListener('click', function () {
    const navAmount3 = parseFloat(document.getElementById('nav-amount').innerText)

    const doneateInputvalue3 = parseFloat(document.getElementById('doneat-input-value3').value);
    const donatePay3 = navAmount3 - doneateInputvalue3;
     if (isNaN(doneateInputvalue3)) {
        alert("Invalid Amount");
        return;
    }
    if (doneateInputvalue3 <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    if (doneateInputvalue3 > navAmount3) {
        alert("Not enough balance");
        return;
    }

    document.getElementById('nav-amount').innerText = donatePay3;

    const donetionTotalAmount3 = parseFloat(document.getElementById('donetion-total-amount3').innerText);
    const totalAmount3 = doneateInputvalue3 + donetionTotalAmount3;
    document.getElementById('donetion-total-amount3').innerText = totalAmount3;
    document.getElementById('doneat-input-value3').value = ""

    const doneteHirstoryItem = document.createElement('div');

    doneteHirstoryItem.innerHTML = `
    <div class="bg-white p-3 rounded-lg shadow mt-3">
      <h1  class="text-2xl font-bold">
            ${doneateInputvalue3}Taka is Aid for Injured in the Quota Movement </h1>
        
   <p class="text-sm">${new Date().toLocaleString()}</p>
     <div>
 `;

    const historyContainer = document.getElementById('donete-history');

    historyContainer.appendChild(doneteHirstoryItem);


})



const donetionButton = document.getElementById('donetion-bnt');
const historyButton = document.getElementById('history-btn');

donetionButton.addEventListener('click', function () {

    donetionButton.classList.add(
        'bg-lime-300',
        'text-white',
        'hover:bg-lime-400'
    );

    historyButton.classList.remove(
        'bg-lime-300',
        'text-white',
        'hover:bg-lime-400'
    );

    document.getElementById('donete-container').classList.remove('hidden');
    document.getElementById('donete-history').classList.add('hidden');
});

historyButton.addEventListener('click', function () {

    historyButton.classList.add(
        'bg-lime-300',
        'text-white',
        'hover:bg-lime-400'
    );

    donetionButton.classList.remove(
        'bg-lime-300',
        'text-white',
        'hover:bg-lime-400'
    );

    document.getElementById('donete-container').classList.add('hidden');
    document.getElementById('donete-history').classList.remove('hidden');
});
