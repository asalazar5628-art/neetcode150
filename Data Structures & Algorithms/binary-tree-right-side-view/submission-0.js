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
     * @return {number[]}
     */
    rightSideView(root) {
        //Breadth First Search
        //create the queue
        let queue = []
        let res = []

        //check if the root node is not null
        if(root !== null){
            queue.push(root)
            res.push
        }

        //while the queue is not empty
        while(queue.length > 0){

            //grab the length of the level you are on
            let levelLength = queue.length

            for(let i = 0; i < levelLength; i++){
                //grab the first node in the queue
                let node = queue.shift()

                //we only want the first one in the queue since i am adding them 
                //right then left
                //this way we can still catch the single nodes
                if(i === 0){
                    res.push(node.val)
                }

                //if right child exists push it
                if(node.right !== null){
                    queue.push(node.right)
                }
                //if left child exists push it
                if(node.left !== null){
                    queue.push(node.left)
                }

                

            }
        }

        return res

    }
}
