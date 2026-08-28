class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let tempString = "";
        if(strs.length === 0){
            return ''
        }
        //grab the size of the strings
        for(const string of strs){
            let currSize = string.length
            tempString += `${currSize}%`
            tempString += string
        }
        
        console.log(tempString)
        //5%Hello5%World
        return tempString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let tempString = ""
        let count = 0
        let res = []
        //first character is the size of the string
        
        let i = 0;

        while(i < str.length){


            let delimeterIndex = str.indexOf("%", i);

            let sizeOfString = str.substring(i, delimeterIndex + 1)

            let num = parseInt(sizeOfString, 10);


            i = delimeterIndex + 1;

            let word = str.substring(i, num + i);
            res.push(word);

            i += num
        }

        return res
    }
}
 