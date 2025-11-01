function moneyManager(history) {
    // code here
    let total = 0;
    if (history === undefined) {
        return "Invalid data"
    }
    if (history.length === 0) {
        return "No data"
    } else {
        for (let i = 0; i < history.length; i++) {
            total += Number(history[i])
            // console.log(total, "<< total");
        }
        return `Total today's expenses $ ${total}.00`
    }
}

console.log(moneyManager())
// Invalid Data

console.log(moneyManager([]))
// No data

console.log(moneyManager([5000, 2000, 3000, 4000, 1000]))
// Total today's expenses $ 15000.00