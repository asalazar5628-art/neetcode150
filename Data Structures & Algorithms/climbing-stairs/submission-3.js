class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {

        //we can only go one or two steps at a time
        let one = 1
        let two = 1

        for(let i = 0; i < n - 1; i++){
            let temp = one;
            console.log("--------one----------", one)
            console.log("--------two----------", two)
            one = one + two;
            two = temp;
        }

        return one
    }
}
