
export function lengthOfLongestSubstring(s: string): number {
    let res = 0;
    const map = new Map<string, number>();
    let left = 0;

    for (let right = 0; right < s.length; right++) {
        const currentChar = s.charAt(right);
        if (map.has(currentChar)) {
            const currentIndex = map.get(currentChar) || 0;
            if (left <= currentIndex) {
                left = currentIndex + 1;
            }
        }

        map.set(currentChar, right);

        res = Math.max(res, right - left + 1)
    }

    return res;
};