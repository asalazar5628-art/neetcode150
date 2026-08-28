class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //loop through the nums array
        //check for amount of times a number appears in array
        //if it is more than once than return false

        let my_map = new Map();

        for(const int of nums){
            my_map.set(int, (my_map.get(int) || 0) + 1);

            if(my_map.get(int) > 1){
                return true;
            }
        }

        return false;
    }
}
