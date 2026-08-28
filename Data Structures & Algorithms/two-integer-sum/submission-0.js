class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let my_map = new Map();

        for(let i = 0; i < nums.length; i ++){
            let diff = target - nums[i]

            if(my_map.has(diff)){
                return([my_map.get(diff), i])
            }

            my_map.set(nums[i], i)
        }

        return []
        
    }
}
