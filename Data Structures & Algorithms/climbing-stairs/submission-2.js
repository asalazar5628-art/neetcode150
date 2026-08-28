class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        //I had something similar to fibonacci sequence but got time limit exceed issue
        let one = 1;
        let two = 1;

        for(let i = 0; i < n - 1; i++){
            let temp = one;
            one = one + two
            two = temp
        }
        return one
    }
}
