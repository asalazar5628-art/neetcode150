class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {

        /*
            the way I see this is we have to keep track of the highest possible 
            height we can keep in order and keep track of the width
        */
        let stack = []
        let area = 0
        for(let i = 0; i < heights.length; i++){
            let currHeight = heights[i]
            let start = i

            while(stack.length > 0 && currHeight < stack[stack.length - 1][1]){
                //get the smallest height using math.min
                let [topI, topH] = stack.pop()
                let areaheight = Math.min(currHeight, topH)

                let width = i - topI

                area = Math.max(area, topH * width)
                start = topI
            }

            stack.push([start, currHeight])
        }

        for(const [index, height] of stack){
            area = Math.max(area, height * (heights.length - index))
        }
        return area
    }
}
