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
     * @return {boolean}
     */
    isBalanced(root) {
        let bool;


        function dfs(root){

            if(root === null){
                return [1, 0]
            }

            let left = dfs(root.left)

            let right = dfs(root.right)
            let balance = false
            
            if(left[0] === 1 &&
               right[0] === 1 &&
               Math.abs(left[1] - right[1]) <= 1){
                balance = true
               }

            let height = 1 + Math.max(left[1], right[1])

            return[balance ? 1 : 0, height]
        }

        bool = dfs(root)[0] === 1
        return bool
    }
}
