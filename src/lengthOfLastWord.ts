function lengthOfLastWord(s: string): number {
    let res = 0;
    let facedLetters = false
    for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] === " ") {
            if (facedLetters) {
                break;
            }
            continue;
        }
        res++;
    }
    return res;
};