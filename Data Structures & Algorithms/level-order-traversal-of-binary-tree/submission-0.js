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
     * @return {number[][]}
     */
    levelOrder(root) {
        let resArr = [];
        let queue = [];
        if(root != null){
            queue.push(root)
        }

        while(queue.length > 0){
            let levelLength = queue.length;
            let temp = [];
            //go through the Level
            for(let i = 0; i < levelLength; i++){
                //remove first element from queue
                let curr = queue.shift();
                
                temp.push(curr.val)
                //add the left node to queue
                if(curr.left != null){
                    queue.push(curr.left)
                }
                if(curr.right != null){
                    queue.push(curr.right)
                }
            }
            resArr.push(temp);
        }

        return resArr;

    }
}
