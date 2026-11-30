function vowelIndices(word){
  const vowels = new Set(["a", "i", "u", "e", "o", "y", "A", "I", "U", "E", "O", "Y"]);
  const vowPos = [];
  for (let i = 0; i < word.length; i++) {
    if (vowels.has(word[i])) {
      vowPos.push(i + 1);
    }
  }
  return vowPos;
}

console.log(vowelIndices("Hello"));