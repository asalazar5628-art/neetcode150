class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        //Calculate the products of everything left -> right
        //then do the same right -> left
        
        let res = [];

        for(let i = 0; i < nums.length; i++){
            //have the base product start at 1
            //if it starts at 0 then it goes through 0 multiplication
            let total = 1;
            for(let j = 0; j < nums.length; j++){
                //only when i != j we can multiply
                if(j !== i){
                    total *= nums[j]
                }
            }

            res.push(total)
        }
        return res
    }
}
