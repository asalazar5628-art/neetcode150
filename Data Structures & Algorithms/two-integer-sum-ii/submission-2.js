class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0;
        let end = numbers.length - 1

        while(start < end){
            //to low go further
            //to high go lower
            //return the indexes not the actual numbers
            if((numbers[start] + numbers[end]) < target){
                start++
            } else if((numbers[start] + numbers[end]) > target){
                end--
            } else {
                return([start + 1, end + 1])
            }
            
        }
    }
}