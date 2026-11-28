class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {

        const adjLst = new Map()
        for (const [a,b] of prerequisites) {
            if (adjLst.has(a) === false) {
                adjLst.set(a, [])
            }
            adjLst.get(a).push(b)
        }

        //console.log(adjLst)

        const UNSEEN = 0
        const VISITING = 1
        const VISITED = 2 

        const visited = new Map()

        for (let course = 0; course < numCourses; course++) {
            visited.set(course, UNSEEN)
        }

        function dfs(node) {
            if (visited.get(node) === VISITED) {
                return true
            }
            if (visited.get(node) === VISITING) {
                return false
            }

            visited.set(node, VISITING)

            for (const neighbor of adjLst.get(node) ?? []) {
                if (dfs(neighbor) == false) {
                    return false
                }
            }
            visited.set(node, VISITED)
            return true
        }

        for (let course = 0; course < numCourses; course++) {
            if (dfs(course) === false) {
                return false
            }
        }


        return true

    }
}
