class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        //brackets have to be closed of the same type
        //brackets are closed in the correct order
        //every closed bracket has a open bracket of the same type

        let myStack = [];

        //using a stack we can go through each character
        //push openings into the stack

        for(let i = 0; i < s.length; i++){
            if(s[i] === '[' ||s[i] === '(' || s[i] === '{'){
                myStack.push(s[i])
            }else{
                if(s[i] === ']' && myStack[myStack.length - 1] === '['){
                    myStack.pop()
                    continue
                }else if(s[i] === '}' && myStack[myStack.length - 1] === '{'){
                    myStack.pop()
                    continue
                }else if(s[i] === ')' && myStack[myStack.length - 1] === '('){
                    myStack.pop()
                    continue
                } else {
                    return false;
                }  
            }

        }

        if(myStack.length !== 0){
            return false
        }

        return true

        
    }
}
