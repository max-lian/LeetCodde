function strStr1(haystack: string, needle: string): number {
    return haystack.indexOf(needle);
};

export function strStr2(haystack: string, needle: string): number {
    if (haystack.length < needle.length) return -1;

    if (haystack.length === needle.length) return haystack == needle ? 0 : -1;
    
    for (let i = 0; i < haystack.length - needle.length; i++) {
        let j = 0;
        while ((haystack[i + j] === needle[j]) && j < needle.length) {
            j++;
        }
        console.log(i, j);
        if (needle.length <= j) {
            return i;
        }

    }
    return -1;
};