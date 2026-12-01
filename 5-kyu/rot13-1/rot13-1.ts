export function rot13(message: string): string {
    let new_string = '';
    let dirtyRegex: RegExp = /\u0000/;
​
    for (let idx = 0; idx <= message.length; idx ++){
        let ascii_og = message.charCodeAt(Number(idx))
        
        if (ascii_og >= 0 && ascii_og <= 64 || ascii_og >= 91 && ascii_og <= 96 || ascii_og >= 123 && ascii_og <= 127){
            new_string += message[idx]
        }
        
        else if (ascii_og >= 97 && ascii_og <= 122){
            new_string += ascii_og + 13 >= 123
                            ? String.fromCharCode(((ascii_og + 13) % 123) + 97)
                            : String.fromCharCode(ascii_og + 13)
        }
​
        else {
            new_string += ascii_og + 13 >= 91
                            ? String.fromCharCode(((ascii_og + 13) % 91) + 65)
                            : String.fromCharCode(ascii_og + 13)
        }
            
    }
​
    return new_string.replace(dirtyRegex, "");
}