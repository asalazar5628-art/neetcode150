/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        let queue = []

        let level = 0

        if(root !== null){
            queue.push(root)
        }

        while(queue.length > 0){
            console.log("Current level" + level)            

            let levelLength = queue.length

            for(let i = 0; i < levelLength; i++){
                let node = queue.shift()
                if(node.left !== null){
                    queue.push(node.left)
                }

                if(node.right !== null){
                    queue.push(node.right)
                }
            }

            level++
        }

        return(level)
    }
}
