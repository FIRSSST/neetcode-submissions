class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        def k_works(k):
            hours = 0 
            for p in piles:
                hours += math.ceil(p / k)
            
            return hours <= h 
        
        l = 1
        r = max(piles)
        min_so_far = r
        while l < r:
            k = (l + r) // 2
            if k_works(k):
                min_so_far = min(min_so_far, k)
                r = k 
            else:
                l = k + 1
        
        return min_so_far
        

        