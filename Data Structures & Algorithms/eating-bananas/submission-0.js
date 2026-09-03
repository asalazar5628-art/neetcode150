class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let left = 1;
        let right = Math.max(...piles);
        let k = 1;

        while(left <= right){
            let mid = Math.floor( (left + right) / 2 )

            if(this.slowEnough(mid, piles, h)){
                k = mid 
                right = mid - 1
            }else{
                left = mid + 1
            }
        }

        return k
    }

    slowEnough(k, piles, h){
        let hours = 0;
        for(const bananas of piles){
            hours += Math.ceil(bananas / k)
        }

        if(hours <= h){
            return true
        }
    }
}
