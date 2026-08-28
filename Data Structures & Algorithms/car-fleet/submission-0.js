class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        //i am going to use a stack to keep track of the number of fleets

        //to track how the cars will end up meeting each other or not is by 
        //calculating the time it would take each car to meet the target
        //time = (target - position) / speed
        //if the car DOES meet with another to make a fleet we pop that car

        //need to start from the the greatest position and go down from there
        //because we want to see if the later cars will be able to meet the early cars

        let map = new Map() // position, speed 
        let stack = [] // for the fleets

        for(let i = 0; i < position.length; i++){
            //since the positions are all unique
            map.set(position[i], speed[i])
        }

        //sort the map by descending order
        let sortMap = new Map([...map].sort((a, b) =>{
            return b[0] - a[0]
        }))

        //console.log(sortMap)

        for(const [pos, mph] of sortMap){
            let time = (target - pos) / mph

            stack.push(time)
            if(stack.length >= 2 && stack[stack.length - 1] <= stack[stack.length - 2]){
               //then pop it from the stack because it has become one with the one that came before it 
               stack.pop() 
            }
        }

        return stack.length
    }
}
