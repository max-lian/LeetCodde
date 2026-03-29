export function zigzagConvert(s: string, numRows: number): string {
    let res = "";
    if (numRows === 1) {
        return s;
    }
    for (let i = 0; i < numRows; i++) {
        let j = i;
        while (j < s.length) {
            res += s[j];
            if (((j - i) % (numRows - 1)) === 0) {
                j += (((numRows - i - 1) || (numRows - 1)) * 2);
            } else {
                j += i * 2;
            }
        }
    }

    return res;
};