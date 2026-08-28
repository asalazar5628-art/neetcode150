class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[][]}
     */
    transpose(matrix) {

        //i need to make the rows of the matrix and put them in the columns
        //go through the 2d matrix make a temp of the row

        let row = matrix.length
        let col = matrix[0].length
        let resMatrix = [];

        for(let i = 0; i < col; i++){
            resMatrix[i] = []
            for(let j = 0; j < row; j++){
                resMatrix[i].push(matrix[j][i]);
            }
        }

        return resMatrix
    }
}
