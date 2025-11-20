let currentExpression = '';
let history = [];

function pressKey(key){
	currentExpression += key;
	document.getElementById('display').innerText = currentExpression;
}
function clearScreen() {
	currentExpression = '';
	document.getElementById('display').innerText = '0'; 
}

function calculate() {
	try{
		const result = eval(currentExpression);
		document.getElementById('display').innerText = result;
		//Ajouter l'operation a l'historique
		history.push(`${currentExpression} = ${result}`);
		currentExpression = result.toString();
		updateHistory();
	} catch(error) {
		document.getElementById('display').innerText = 'Erreur';
	}
}

document.querySelector('.toggle-history').addEventListener('click', () => {
	document.getElementById('history').classList.add('active');
});
document.querySelector('.back-to-calculator').addEventListener('click', () => {
	document.getElementById('history').classList.remove('active');
});

function updateHistory() {
	const historyList = document.getElementById('history-list');
	historyList.innerHTML = ''; //efface l'historique precedent
	history.forEach((operation) => {
		const li = document.createElement('li');
		li.innerText = operation;
		historyList.appendChild(li);	
	}); 
}


function toggleHistory() {

	const historyDiv = document.getElementById('history');
	historyDiv.classList.toggle('active');
}
