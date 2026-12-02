function averageString(str) {
    let arr = str.split(" ");
    const transformed = arr.map((num) => {
        switch (num) {
            case "one": return 1;
            case "two": return 2;
            case "three": return 3;
            case "four": return 4;
            case "five": return 5;
            case "six": return 6;
            case "seven": return 7;
            case "eight": return 8;
            case "nine": return 9;
            case "zero": return 0;
            default: return "n/a";
        }
    });

    let sum = 0;
    for (let i = 0; i < transformed.length; i++) {
        sum += transformed[i];
    }

    let average = sum / transformed.length;

    let answer = "";
    if (!(transformed.includes("n/a"))) {
        switch (Math.floor(average)) {
            case 1: answer += "one"; break;
            case 2: answer += "two"; break;
            case 3: answer += "three"; break;
            case 4: answer += "four"; break;
            case 5: answer += "five"; break;
            case 6: answer += "six"; break;
            case 7: answer += "seven"; break;
            case 8: answer += "eight"; break;
            case 9: answer += "nine"; break;
            case 0: answer += "zero"; break;
            default: answer += "n/a";
        }
    } else {
        answer += "n/a";
    }

    return answer;
}

console.log(averageString("zero nine five two"));   