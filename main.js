const knightsMoves = require("./knightsMoves");

function explicitOutput(steps) {
	if (steps === null) return null;
	console.log(`=> You mande it in ${steps.length} moves! Here's your path:`);
	steps.forEach(step => console.log(step));
}

const move = knightsMoves([3, 3], [4, 3]);
explicitOutput(move);

const move1 = knightsMoves([0, 0], [7, 7]);
explicitOutput(move1);

const move2 = knightsMoves([0, 0], [0, 0]);
explicitOutput(move2);

const move3 = knightsMoves([0, 0], [2, 10]);
explicitOutput(move3);

const move4 = knightsMoves([0, 0], [2, -2]);
explicitOutput(move4);
