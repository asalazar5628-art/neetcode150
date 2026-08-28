class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        //need a map to store all of the words that have the same character count

        //go thring the array of strings and have their length

        //

        let myMap = new Map();

        for(const s of strs){

            let count = Array.from({ length: 26}, () => 0);

            for(const char of s){

                //subtract the ascii value of the current char with 'a'

                count[char.charCodeAt(0) - 'a'.charCodeAt(0)] += 1;
            }

            //this makes the count of each letter and actual key to reference if they have the same letters
            let key = count.join(',')

            //if it does not have the key then you have to make that val an array
            if(!myMap.has(key)){
               myMap.set(key, []) 
            }

            //now that its in there we can push the strings into that key value
            //SINCE ARRARYS ARE PASSED BY REFERENCE WE CAN ALTER IT RIGHT HERE
            let tempVal = myMap.get(key)
            tempVal.push(s)

        }
        return [...myMap.values()]
    }
}
