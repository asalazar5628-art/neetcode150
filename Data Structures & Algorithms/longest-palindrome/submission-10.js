class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    longestPalindrome(s) {
        let my_map = new Map();
        let res = 0;

        for(const char of s){
            if(my_map.has(char)){
                let newVal = my_map.get(char) + 1;
                my_map.set(char, newVal);
            }else{
                my_map.set(char, 1);
            }
        }

        let hasOdd = false;
        for(const [key, val] of my_map){
            if(val % 2 === 0 ){
                res += val
            }else{
                res += val - 1
                hasOdd = true
            }
        }

        if(hasOdd){
            res = res + 1
        }
    
        return(res);
    }
}
