class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {

        let res = new Array(temperatures.length).fill(0)
        //stack will help keep track of the days that are waiting for warmer temp
        let stack = []
        
        //go through temperatures 
        for(let i = 0; i < temperatures.length; i++){
            let currTemp = temperatures[i]
            //while the current temp is greater than the temp at the stop of the stack
            while(stack.length > 0 && currTemp > stack[stack.length - 1][0]){
                //grab top of stack [temp, index]
                let [topTemp, topIndex] = stack.pop();
                //for every temp its greater than set the index difference on the result array
                res[topIndex] = i - topIndex
            }

            stack.push([currTemp, i]) // curr temp and its index
        }

        return res
    }
}
