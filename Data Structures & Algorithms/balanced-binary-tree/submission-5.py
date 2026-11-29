# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:

        if root == None:
            return True
        stack = [(root, False)]  # (node, children_expanded)
        height  = {}
        while stack:
            node, children_expanded = stack.pop()

            if not node:
                continue

            if children_expanded:
                #print(node.val)  # now we can visit it
                left_height = height.get(node.left, 0)
                right_height = height.get(node.right, 0)
                height[node] = max(left_height, right_height) + 1

                if abs(left_height - right_height) > 1:
                    return False

            else:
                # mark as ready to visit later
                stack.append((node, True))
                stack.append((node.right, False))
                stack.append((node.left, False))
            

        
        return True