function knightsMoves(pos1, pos2) {
	const [x1, y1] = pos1;
	const [x2, y2] = pos2;

	if (
		x1 < 0 ||
		x1 > 7 ||
		x2 < 0 ||
		x2 > 7 ||
		y1 < 0 ||
		y1 > 7 ||
		y2 < 0 ||
		y2 > 7
	) {
		return null;
	}

	if (pos1[0] === pos2[0] && pos1[1] === pos2[1]) {
		return pos1;
	}

	const queue = [];
	queue.push(pos1);

	const hashMap = {};

	while (queue.length > 0) {
		const currPos = queue.shift();

		if (currPos[0] === pos2[0] && currPos[1] === pos2[1]) {
			break;
		}

		const nextMoveArr = calcPossibleMovesFrom(currPos);

		for (let i = 0; i < nextMoveArr.length; i++) {
			const currMove = nextMoveArr[i];

			if (hashMap[currMove] === undefined) {
				hashMap[currMove] = currPos;
				queue.push(currMove);
			}
		}
	}

	let currNode = pos2;
	const shortPath = [];

	while (currNode !== pos1) {
		shortPath.unshift(currNode);
		currNode = hashMap[currNode];

		if (currNode === pos1) {
			shortPath.unshift(currNode);
		}
	}

	return shortPath;
}

function calcPossibleMovesFrom(pos) {
	const [x, y] = pos;

	const terms = [-2, -1, 1, 2];
	const possibleX = [];

	terms.forEach(item => {
		const currValue = x + item;
		if (currValue >= 0 && currValue <= 7) {
			possibleX.push(currValue);
		}
	});

	const possibleY = [];
	terms.forEach(item => {
		const currValue = y + item;
		if (currValue >= 0 && currValue <= 7) {
			possibleY.push(currValue);
		}
	});

	// console.log({ possibleX, possibleY });

	const output = [];

	for (let i = 0; i < possibleX.length; i++) {
		const currX = possibleX[i];

		for (let j = 0; j < possibleY.length; j++) {
			const currY = possibleY[j];
			if (
				currX + currY === x + y + 3 ||
				currX + currY === x + y - 3 ||
				currX + currY === x + y + 3 ||
				currX + currY === x + y + 1 ||
				currX + currY === x + y - 1
			) {
				output.push([currX, currY]);
			}
		}
	}
	return output;
}

// const moves00 = calcPossibleMovesFrom([0, 0]);
// const moves33 = calcPossibleMovesFrom([3, 3]);

// console.log({ moves00 });
// console.log({ moves33 });

const move = knightsMoves([0, 0], [3, 3]);
console.log({ move });

const move1 = knightsMoves([0, 0], [7, 7]);
console.log({ move1 });

const move2 = knightsMoves([0, 0], [0, 0]);
console.log({ move2 });

const move3 = knightsMoves([0, 0], [2, 10]);
console.log({ move3 });

const move4 = knightsMoves([0, 0], [2, -2]);
console.log({ move4 });
