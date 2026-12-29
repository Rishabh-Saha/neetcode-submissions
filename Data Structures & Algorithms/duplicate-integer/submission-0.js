class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const checkNum = {};
        let hasDuplicate = false;
        nums.forEach((num) => {
            if(checkNum[num]) {
                hasDuplicate = true;
            } else {
                checkNum[num] = 1;
            }
        })
        return hasDuplicate;
    }
}
