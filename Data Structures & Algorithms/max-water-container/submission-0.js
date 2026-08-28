class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        //heights[i] represents the height of the i'th bar
        let res = 0;
        let left = 0;
        let right = heights.length - 1
        while(left < right){

            //get the amount of water
            let waterArea = (right - left) * Math.min(heights[left], heights[right])

            //update the result
            res = Math.max(res, waterArea)
            if(heights[left] <= heights[right]){
                left++
            }else{
                right--
            }
        }

        return res
    }
}
