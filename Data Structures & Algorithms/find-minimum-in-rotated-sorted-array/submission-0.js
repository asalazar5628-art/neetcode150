class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {

        //the array is rotated and we dont know where the min number is BUT they are sorted
        //we are gonna start at the two ends of the array
        let left = 0
        let right = nums.length - 1
        let res;
        

        //if mid > right then that means that we reached the max value
        //so that means we can skip the the rest of the array to the left of that
        //

        while(left < right){
            let mid = Math.floor((left + right) / 2)
            if(nums[mid] > nums[right]){
                
                left = mid + 1
            }else{
                right = mid
            }

        }
        return nums[left]
    }

    // minNum(currNum, endNum){
    //     //dont know what the max number is

    //     if(currNum > endNum){
    //         return 1
    //     }else if(currNum < endNum){
    //         return -1
    //     }else{
    //         return false
    //     }
    // }
}
