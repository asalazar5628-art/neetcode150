class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        let mySet = new Set();

        //populate the map
        for(const int of nums){   
            mySet.add(int)
        }

        let maxSize = 0
        for(const int of mySet){
            if(!mySet.has(int - 1)){
                let currNum = int
                let currLength = 1
                while(mySet.has(currNum + 1)){
                    currNum += 1
                    currLength += 1
                }
                maxSize = Math.max(maxSize, currLength)
                
            }
        } 

        return maxSize
    }
}
