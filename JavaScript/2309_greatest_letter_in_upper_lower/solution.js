function greatest_letter(string) {
    let letter_dict = new Object();
    for (let letter of string) {
        if (string.includes(letter.toUpperCase()) && string.includes(letter.toLowerCase())) {
            letter_dict[letter.toUpperCase()] = letter.toUpperCase().charCodeAt(0);
        }
    }
    for (let [key,value] of Object.entries(letter_dict)) {
        if (value == Math.max(...Object.values(letter_dict))) {
            return key;
        }
    }
    return "";
}

const string = "arRAzFif";
console.log(greatest_letter(string));