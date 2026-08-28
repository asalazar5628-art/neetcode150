class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = [];
        //let res = 0;

        for(const item of tokens){
            if(item !== "+" && item !== "-" && item !== "*" && item !== "/"){
                stack.push(item)
            }else if(item === "+"){
                //second operand is popped first
                let second = parseInt(stack.pop(), 10)
                let first = parseInt(stack.pop(), 10)
               stack.push(first + second)
            }else if(item === "-"){
                let second = parseInt(stack.pop(), 10)
                let first = parseInt(stack.pop(), 10)
                stack.push(first - second)
            }else if(item === "*"){
                let second = parseInt(stack.pop(), 10)
                let first = parseInt(stack.pop(), 10)
                stack.push(first * second)
            }else if(item === "/"){
                let second = parseInt(stack.pop(), 10)
                let first = parseInt(stack.pop(), 10)
                stack.push(Math.trunc(first / second))
            }
        }

        return stack[stack.length - 1]
    }
}
