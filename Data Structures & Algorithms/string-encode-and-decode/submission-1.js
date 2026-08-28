class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let tempString = "";
        //if(str)
        for(const string of strs){
            tempString += string
            tempString += "é"
        }
        console.log(tempString)
        return tempString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let tempString = ""
        let res = []
        // console.log("----------------", str)
        for(let i = 0; i < str.length; i++){
            if(str[i] === "é"){
                //start a new word
                res.push(tempString)
                tempString = "";
            }else{
                tempString += str[i]
            }

               
        }

        return res
    }
}
 