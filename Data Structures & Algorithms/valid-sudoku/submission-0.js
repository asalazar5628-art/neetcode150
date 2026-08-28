class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {

        //loop through board and populate my SETS of rows, col, and CELLS?
        let ROW = Array.from({length: 9}, () => new Set)
        let COLS =  Array.from({length: 9}, () => new Set)
        let CELLS =  Array.from({length: 9}, () => new Set)

        for(let r = 0; r < 9; r++){
            
            for(let c = 0; c < 9; c++){

                //its a '.' then do nothing
                if(board[r][c] === '.'){
                    continue;
                }

                //this is the index inside the cell
                let cellIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3)

                //check if row has duplicates
                if(ROW[r].has(board[r][c])){
                    return false
                }

                //check if col has duplicates
                if(COLS[c].has(board[r][c])){
                    return false
                }

                if(CELLS[cellIndex].has(board[r][c])){
                    return false
                }

                //populate them
                ROW[r].add(board[r][c])
                COLS[c].add(board[r][c])
                CELLS[cellIndex].add(board[r][c])

            }

        }

        return true
    }
}
