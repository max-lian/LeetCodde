const maxAllowedNumber = Math.pow(2, 31) - 1;
const minAllowedNumber = -Math.pow(2, 31);

export function myAtoi(s: string): number {
    let res = "";
    const hasDigit = /\d/;
    const isAllowedOperator = /^[+-]$/;

    let i = 0;
    while (s.charAt(i) === " ") {
        i++;
    }

    const normalizedString = s.slice(i);

    for (let i = 0; i < normalizedString.length; i++) {
        const currentChar = normalizedString.charAt(i);
        if (hasDigit.test(currentChar)) {
            if (currentChar === "0") {
                if (hasDigit.test(res) || !hasDigit.test(normalizedString.charAt(i + 1))) {
                    res += currentChar;
                }
            } else {
                res += currentChar;
            }
            continue;
        }
        if (isAllowedOperator.test(currentChar)) {
            if (res.length === 0) {
                res += currentChar;
            }
            else {
                break;
            }
            continue;
        }
        break;
    }

    if (res.length > 11) {
        if (res.charAt(0) === "-") {
            return minAllowedNumber;
        }
        return maxAllowedNumber;
    }

    const finNumber = +res || 0;
    if (finNumber > maxAllowedNumber) {
        return maxAllowedNumber;
    }
    if (finNumber < minAllowedNumber) {
        return minAllowedNumber;
    }
    return finNumber;
};