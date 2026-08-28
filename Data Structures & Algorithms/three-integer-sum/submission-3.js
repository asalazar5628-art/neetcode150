class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = []
        nums.sort( (a, b) => {
            return a - b
        })


        for(let i = 0; i < nums.length; i++){
            if( i > 0 && nums[i] === nums[i - 1]){
                continue
            }

            let start = i + 1
            let end = nums.length - 1

            
            while(start < end){

                if(nums[i] + nums[start] + nums[end] === 0){
                    
                    res.push([nums[i], nums[start], nums[end]])
                    start++
                    end--

                    //need to check if these are the same
                    while(start < end && nums[start] === nums[start - 1]){
                        start++
                    }
                    while(start < end && nums[end] === nums[end + 1]){
                        end--
                    }
                }else if(nums[i] + nums[start] + nums[end] > 0){
                    end--
                }else{
                    start++
                }
            }
        }

        return res
        
    }
}
