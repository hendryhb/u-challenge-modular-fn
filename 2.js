let string = "Ebba-26-Stockholm;Mike-30-California;Charlotte-35-London"

// Custom Modular Function
function helperSplit(string, separator) {
	let result = [];
	let tempStr = "";

	if(string === undefined) {
		return "Invalid input"
	}
	for (let i = 0; i <= string.length; i++) {
		let perChar = string[i];
		if (perChar !== separator && perChar !== undefined) {
			tempStr += perChar;
		} else {
			result.push(tempStr);
			tempStr = "";
			// console.log(result, "<< result helperSplit");
		}
	}
	return result;
}

function mainSplit(text) { // 'Ebba-26-Stockholm', 'Mike-30-California', 'Charlotte-35-London'
	let result = [];

	if (text === undefined) {
		return "Invalid input"
	}
	if (text.length ===0) {
		return result;
	}
	let records = helperSplit(text, ';'); 
	// console.log(records, "<< records mainSplit"); // [ 'Ebba-26-Stockholm', 'Mike-30-California', 'Charlotte-35-London' ]
	for (let r = 0; r < records.length; r++) {
		let mainFnString = records[r];
		let row = helperSplit(mainFnString, '-'); 
		result.push(row)
		// console.log(result, "<< result mainSplit");
	}
	return result;
}

console.log(mainSplit(string));
// [
//   [ 'Ebba', '26', 'Stockholm' ],
//   [ 'Mike', '30', 'California' ],
//   [ 'Charlotte', '35', 'London' ]
// ]