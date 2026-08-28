const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */

    
    numIslands(grid) {

        //island count
        let iCount = 0;

        //loop through the grid 
        for(let row = 0; row < grid.length; row++){
            for(let col = 0; col < grid[row].length; col++){

                //if it is water or I have seen it already then I continue to the next element
                if(grid[row][col] === '0' || grid[row][col] === '9'){
                    continue;
                }

                //incrememnt the count when i dont continue to the next
                iCount++

                //call helper function to check if the surrounding elements is water or island
                this.isIsland(grid, row, col);
            }
        }

        return iCount
        

    }

    isIsland(grid, row, col){
        //set the current index i am at to a different value to mark that I have been to this island
        grid[row][col] = '9';
        
        //next row and next col will use directions to see the surrounding indices
        let nextRow;
        let nextCol;

        //BFS BABY
        let queue = [];

        //dont neet to check if the current value is "null" or 0 becuase I check before entering this function
        queue.push([row, col])

        while(queue.length > 0){
            let nextCoord = queue.shift();

            row = nextCoord[0];
            col = nextCoord[1];

            //check the boundaries 
            for(const dir of directions){
                if(row + dir[0] < 0 
                || row + dir[0] >= grid.length 
                || col + dir[1] < 0
                || col + dir[1] >= grid[0].length){
                    continue;
                }

                //when we dont conitnue we move on to the next coord
                nextRow = row + dir[0];
                nextCol = col + dir[1];

                //check to see if we have seen that number
                if(grid[nextRow][nextCol] === '0' || grid[nextRow][nextCol] === '9'){
                    continue;
                }
                grid[nextRow][nextCol] = '9';
                queue.push([nextRow, nextCol]);
            }
        }
    }
}
