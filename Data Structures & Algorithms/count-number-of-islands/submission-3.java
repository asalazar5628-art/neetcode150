class Solution {

    int[][] directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}}; 

    public int numIslands(char[][] grid) {
        int count = 0; 

        for (int row = 0; row < grid.length; row++) {
            for (int col = 0; col < grid[row].length; col++) {
                if (shouldSkip(grid, row, col)) {
                    continue; 
                }

                count++; 
                markIsland(grid, row, col);
            }
        }

        return count; 
    }

    private void markIsland(char[][] grid, int row, int col) {
        System.out.println("Marking");
        grid[row][col] = '9'; 
        int nextRow; 
        int nextCol;

        Queue<int[]> next = new LinkedList<int[]>();
        next.offer(new int[]{row, col}); 

        while (!next.isEmpty()) {
            int[] nextCoord = next.poll(); 
            row = nextCoord[0]; 
            col = nextCoord[1]; 

            // check boundaries
            for (int[] dir: directions) {
                if (row + dir[0] < 0 
                || row + dir[0] >= grid.length 
                || col + dir[1] < 0
                || col + dir[1] >= grid[row].length
                ) continue; 

                nextRow = row + dir[0]; 
                nextCol = col + dir[1]; 

                // check if seen or 0 (water)
                if (shouldSkip(grid, nextRow, nextCol)) {
                    continue; 
                }
              
                grid[nextRow][nextCol] = '9'; 
                next.offer(new int[]{nextRow, nextCol}); 
            }
        }
    }
//comms, code, verification
//write down questions and answers in comments for interviews
//think about your bounds because of call stack
//
    private boolean shouldSkip(char[][] grid, int row, int col) {
        return (grid[row][col] == '0' || grid[row][col] == '9');
    }
}
