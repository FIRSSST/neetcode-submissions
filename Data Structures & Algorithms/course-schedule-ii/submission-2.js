class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {

        const adjLst = new Map()
        
        for (const [a,b] of prerequisites) {
            if (adjLst.has(a) === false) {
                adjLst.set(a, [])
            }
            adjLst.get(a).push(b)
        }

        const UNSEEN = -1
        const VISITING = 0
        const VISITED = 1

        const visited = new Map()

        const result = new Array() 

        function dfs(course) {
            if (visited.get(course) === VISITED) {
                return true
            }
            if (visited.get(course) === VISITING) {
                return false
            }
            visited.set(course, VISITING)

            for (const neighbor of adjLst.get(course) ?? []) {
                if (dfs(neighbor) === false) {
                    return false
                }
            }

            result.push(course)
            visited.set(course, VISITED)
            return true
        }

        for (let course = 0; course < numCourses; course++) {
            if (dfs(course) === false) {
                return []
            }
        }
        
        return result




    }
}
