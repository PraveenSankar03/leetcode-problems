def greatest_letter(string):
    letter_dict = dict()
    for letter in string:
        if letter.upper() in string and letter.lower() in string:
            letter_dict[letter.upper()] = ord(letter.upper())
    for key,value in letter_dict.items():
        if value == max(letter_dict.values()):
            return key
    return ""

string = "arRAzFif"
print(greatest_letter(string))