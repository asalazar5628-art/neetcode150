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
    diameterOfBinaryTree(root) {

        let maxD = 0;
        function dfs(node){

            if(node === null){
                return 0
            }

            let left = dfs(node.left);
            
            let right = dfs(node.right)

            maxD = Math.max(maxD, left + right)
            
            return Math.max(left, right) + 1
        }

        
        let height = dfs(root)

        return maxD
    }
}
