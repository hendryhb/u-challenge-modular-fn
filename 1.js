let string = "Ebba-26-Stockholm;Mike-30-California;Charlotte-35-London"

// Normal function
function split(text) {
    // code here
    // console.log(text); // Ebba-26-Stockholm;Mike-30-California;Charlotte-35-London
    // 1st split process
    let firstSplit = [];
    let tempStr = "";

    if (text == undefined) {
        return "Invalid input"
    }
    for (let i =0; i <= text.length; i++) {
        let perChar = text[i];
        // console.log(perChar, "<< perChar");
        if (perChar !== ";" && perChar !== undefined) {
            tempStr += perChar;
            // console.log(tempStr, "<< tempStr");
        } else {
            firstSplit.push(tempStr);
            tempStr = "";
        }
    }
    // console.log(firstSplit, "<< firstSplit"); 
    // [ 'Ebba-26-Stockholm', 'Mike-30-California', 'Charlotte-35-London' ]

    // 2nd split process
    let result = [];
    for (let r = 0; r < firstSplit.length; r++) {
        // console.log(firstSplit[r], "<< firstSplit[r]");
        let record = firstSplit[r];
        let row = [];
        let partTempString = "";
        for (let j = 0; j <= record.length; j++) {
            let secondBlockChar = record[j];
            if (secondBlockChar !== "-" && secondBlockChar !== undefined) {
                partTempString += secondBlockChar;
                // console.log(partTempString, "<< partTempString");
            } else {
                row.push(partTempString);
                partTempString = "";
                // console.log(row, "<< row");
            }
        }
        result.push(row);
    }
    return result
}

console.log(split(string));
// [
//     [ 'Ebba', '26', 'Stockholm' ],
//     [ 'Mike', '30', 'California' ],
//     [ 'Charlotte', '35', 'London' ]
//   ]