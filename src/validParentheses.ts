function isValid(s: string): boolean {
    const stack: string[] = [];
    const map: Record<string, string> = {
        "(": ")",
        "{": "}",
        "[": "]",
    }

    for (let i = 0; i < s.length; i++) {
        const currentChar = s[i];
        if (currentChar in map) {
            stack.push(currentChar);
        } else if (stack.length === 0 || map[stack.pop() as string] !== currentChar) {
            return false;
        }
    }

    return !stack.length;
};