function emotions(myString, myFunc) {
    console.log("I am " + myString + ", " + myFunc(2));
}

emotions("happy", function sample(n) {
    let count = "";
    for(let i = 0; i < n; i++) {
        count += "ha";
    }
    
    return count + "!";
});