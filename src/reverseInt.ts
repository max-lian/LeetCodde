const MAX_INT = Math.pow(2, 31) - 1;
const MIN_INT = -MAX_INT + 1;

function reverse(x: number): number {
    let res = "";
    const threshold = Math.pow(10, 10);
    if (x > threshold) {
        return MAX_INT;
    }
    if (x < -threshold) {
        return MIN_INT;
    }

    const xStr = x.toString();

    for (let i = xStr.length - 1; i >= 0; i--) {
        if (xStr[i] !== "-") {
            res += xStr[i];
        }
    }
    const numRes = (xStr.includes("-") ? -1 : 1) * (+res);
    if (numRes > MAX_INT) {
        return 0;
    }
    if (numRes < MIN_INT) {
        return 0;
    }

    return numRes;
};