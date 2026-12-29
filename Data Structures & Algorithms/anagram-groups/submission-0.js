class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let anagramsMap = new Map();
        let groupAnagrams = [];

        for(let i = 0; i < strs.length; i++) {
            const sortedWord = strs[i].split('').sort().join('');
            if(!anagramsMap.has(sortedWord)){
                anagramsMap.set(sortedWord, groupAnagrams.length);
                groupAnagrams.push([strs[i]]);
            } else {
                const index = anagramsMap.get(sortedWord);
                groupAnagrams[index].push(strs[i]);
            }
        }
        return groupAnagrams;
    }
}
