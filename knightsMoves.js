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

	if (x1 === x2 && y1 === y2) {
		return [pos1];
	}

	const queue = [pos1];

	const hashMap = {};
	hashMap[`${x1},${y1}`] = null;

	while (queue.length > 0) {
		const currPos = queue.shift();
		const [cx, cy] = currPos;

		if (cx === x2 && cy === y2) break;

		const nextMoveArr = calcPossibleMovesFrom(currPos);

		for (const move of nextMoveArr) {
			const key = `${move[0]},${move[1]}`;
			if (!(key in hashMap)) {
				hashMap[key] = currPos;
				queue.push(move);
			}
		}
	}

	let currNode = pos2;
	const shortPath = [];

	while (currNode) {
		shortPath.unshift(currNode);
		currNode = hashMap[`${currNode[0]},${currNode[1]}`];
	}

	return shortPath;
}

function calcPossibleMovesFrom([x, y]) {
	const moves = [
		[x + 2, y + 1],
		[x + 2, y - 1],
		[x - 2, y + 1],
		[x - 2, y - 1],
		[x + 1, y + 2],
		[x + 1, y - 2],
		[x - 1, y + 2],
		[x - 1, y - 2],
	];
	return moves.filter(([nx, ny]) => nx >= 0 && nx <= 7 && ny >= 0 && ny <= 7);
}

module.exports = knightsMoves;
