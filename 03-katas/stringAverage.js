function averageString(str) {
  const nums = [{"one" : 1}, {"two" : 2}, {"three" : 3}, {"four" : 4}, {"five" : 5}, {"six" : 6}, {"seven" : 7}, {"eight" : 8}, {"nine" : 9}, {"zero" : 0}];
  let arr = str.split(" ");
  const transformed = arr.map((num) => {
    switch(num) {
        case "one":
          return 1;
          break;
        case "two":
          return 2;
          break;
        case "three":
          return 3;
          break;
        case "four":
          return 4;
          break;
        case "five":
          return 5;
          break;
        case "six":
          return 6;
          break;
        case "seven":
          return 7;
          break;
        case "eight":
          return 8;
          break;
        case "nine":
          return 9;
          break;
        case "zero":
          return 0;
          break;
        default:
          return "n/a";
    }
  })
  
  let sum = 0;
  for(let i = 0; i < transformed.length; i++) {
    sum += transformed[i];
  }
  
  let average = sum / transformed.length;
  
  let answer = "";
  if(!(transformed.includes("n/a"))) {
    switch(Math.floor(average)) {
        case 1:
          answer += "one";
          break;
        case 2:
          answer += "two";
          break;
        case 3:
          answer += "three";
          break;
        case 4:
          answer += "four";
          break;
        case 5:
          answer += "five";
          break;
        case 6:
          answer += "six";
          break;
        case 7:
          answer += "seven";
          break;
        case 8:
          answer += "eight";
          break;
        case 9:
          answer += "nine";
          break;
        case 0:
          answer += "zero";
          break;
        default:
          answer += "n/a";
    }
  } else {
    answer += "n/a";
  }
    
  return answer;
}

console.log(averageString("zero nine five two"));