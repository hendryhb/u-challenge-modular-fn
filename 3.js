function moneyManager(history) {
    // code here
    if (history === undefined) {
        return "Invalid data"
    }
    if (history.length  === 0) {
        return "No data"
    } else {
        return "Data valid"
    }
}

console.log(moneyManager())
// Invalid data

console.log(moneyManager([]))
// No data

console.log(moneyManager([5000, 2000, 3000, 4000, 1000]))
// Data valid