class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {

        /*
            [
                [1,2,3],
                [4,5,6,],
                [7,8,9]
            ]
        */

       const flatSingle = matrix.flat(); 
       let start = 0;
       let end = flatSingle.length - 1;

       while(start <= end){
            let mid = Math.floor((start + end) / 2);

            if(flatSingle[mid] === target){
                return true
            }else if(flatSingle[mid] < target){
                start = start + 1
            }else{
                end = end - 1
            } 
        }

        return false;
    }
}
