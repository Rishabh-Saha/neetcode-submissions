class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let freq = new Map();
        for(let i = 0; i < nums.length; i++) {
            freq.set(nums[i], ((freq.get(nums[i]) || 0) + 1));
        }
        let bucket = Array.from({length: nums.length+1}, x => []);
        let freqArr = Array.from(freq.entries());
        for (let i = 0; i < freqArr.length; i++) {
            bucket[freqArr[i][1]].push(freqArr[i][0])
        }
        let kElems = [];
        for(let i = bucket.length-1; i >= 0; i--) {
            if(kElems.length === k) return kElems;
            if(bucket[i].length) kElems.push(...bucket[i]);
        }
    }
}
