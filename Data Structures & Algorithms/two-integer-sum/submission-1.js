class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let diffMap = new Map();
        let indices = [];
        
        for (let i = 0; i < nums.length; i ++) {
            // console.log(nums[i], diffMap.has(nums[i]));
            if(diffMap.has(nums[i])) {
                indices = [diffMap.get(nums[i]), i]
            }
            const diffWithTarget = target - nums[i];
            // nums[i] = 4; target = 7; Map(3:0)
            diffMap.set(diffWithTarget, i);
            
        }
        // console.log('diffMap ->', diffMap);
        // console.log('indices- >', indices);
        return indices;
    }
}
