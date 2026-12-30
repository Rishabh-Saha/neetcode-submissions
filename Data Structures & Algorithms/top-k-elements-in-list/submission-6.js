class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const newMap = new Map();
        const newNums = nums.sort();
        for(let i = 0; i < newNums.length; i++) {
            if(!newMap.has(newNums[i])) {
                newMap.set(newNums[i], 1);
            } else {
                newMap.set(newNums[i], newMap.get(newNums[i]) + 1);
            }
        }

        const newArrEntries = Array.from(newMap.entries());
        newArrEntries.sort((a, b) => b[1] - a[1]);

        let finalArray = [];
        for(let i = 0; i < k; i++) {
            finalArray.push(newArrEntries[i][0]);
        }
        return finalArray;
    }
}