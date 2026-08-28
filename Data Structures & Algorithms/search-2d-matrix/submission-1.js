class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        /*
            [
                [1,2,3], start = 0, inner index = 0
                [4,5,6,], mid, 
                [7,8,9] end = 2
            ]
        */

       //const flatSingle = matrix.flat(); 
        let outer_left = 0;
        let outer_right = matrix.length - 1;

        while(outer_left <= outer_right){
            let outer_mid = Math.floor((outer_left + outer_right) / 2);
            let inner_left = 0;
            let inner_right = matrix[outer_mid].length - 1;

            //if it is in the current row we are in
            if(target >= matrix[outer_mid][0] && target <= matrix[outer_mid][inner_right]){
                //inner binary search
                while(inner_left <= inner_right){
                    let inner_mid = Math.floor((inner_left + inner_right) / 2);

                    if(target === matrix[outer_mid][inner_mid]){
                        return true;
                    }else if(target < matrix[outer_mid][inner_mid]){
                        inner_right = inner_mid - 1;
                    }else{
                        inner_left = inner_mid + 1
                    }
                }
                //when this while loop finishes then that means that it IS NOT in the matrix
                return false;
            }else if(target < matrix[outer_mid][0]){
                //then its going to be in the previous row
                outer_right = outer_mid - 1;
            }else{
                //then its going to be in the 
                outer_left = outer_mid + 1;
            }
        }


        return false
       
    }
}
