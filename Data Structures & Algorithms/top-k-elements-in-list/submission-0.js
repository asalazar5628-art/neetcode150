class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        //want to count the freq of each item
        //sort using keys 
        //return k items

        let my_map = new Map();
        

        for(const int of nums){
            my_map.set(int, (my_map.get(int) || 0) + 1); 
        }

        let tempArr = [...my_map];
        //[[k,v],[k,v],[],[]]
        tempArr.sort((a, b) => {
            return (b[1] - a[1]);
        });

        let resultArr = tempArr.slice(0, k).map(x => {
            return(x[0]);
        });

        return resultArr;
    }
}
