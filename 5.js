function totalExpenses(history) {
    //code here
    
        tempNumber = 0
        for (let i = 0; i < history.length; i++) {
            // console.log(history[i]);
            tempNumber += Number(history[i])
            // console.log(tempNumber);
        }
        return tempNumber
    
}

function moneyManager(history) {
    //code here
    if (history === undefined) {
        return 'Invalid data'
    }
    if (history.length === 0) { // empty array
        return 'No Data'
    } else {
        let total = totalExpenses(history)
        // console.log(total);
        return `Total today's expenses $ ${total}.00`
    } 
}    

console.log(moneyManager())
// Invalid data

console.log(moneyManager([]))
// No Data

console.log(moneyManager([5000, 2000, 3000, 4000, 1000]))
// Total today's expenses $ 15000.00