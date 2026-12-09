class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:

        for i in range(len(board)):
            s = set()
            for j in range(len(board[i])):
                item = board[i][j]
                if item in s:
                    return False
                elif item in "123456789":
                    s.add(item)
        
        for i in range(len(board)):
            s = set()
            for j in range(len(board[i])):
                item = board[j][i]
                if item in s:
                    return False
                elif item in "123456789":
                    s.add(item)
        

        for r in range(0,9,3):
            for c in range(0,9,3):
                s = set()
                for i in range(r, r + 3):
                    for j in range(c, c + 3):
                        item = board[i][j]
                        if item in s:
                            return False
                        elif item in "123456789":
                            s.add(item)
        
        return True

                