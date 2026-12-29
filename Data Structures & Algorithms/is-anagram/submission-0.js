class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length) {
            return false;
        }

        let sCharSet = new Map();
        let isAnagram = true;

        for (const sChar of s) {
            const currentVal = sCharSet.get(sChar)
            if(currentVal) {
                sCharSet.set(sChar, currentVal + 1);
            } else {
                sCharSet.set(sChar, 1);
            }
        }

        for (const tChar of t) {
            const currentVal = sCharSet.get(tChar)
            if(!currentVal) {
                isAnagram = false;
                break;
            } 
            sCharSet.set(tChar, currentVal - 1);
        }

        for (const value of sCharSet.values()) {
            console.log("value: ", value);
            if(value != 0) {
                isAnagram = false;
                break;
            }
        }

        return isAnagram;
    }
}
