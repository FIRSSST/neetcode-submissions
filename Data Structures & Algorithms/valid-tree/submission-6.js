class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {

        const adjLst = new Map() 

        for (const [a,b] of edges) {
            if (adjLst.has(a) === false) {
                adjLst.set(a, [])
            }
            if (adjLst.has(b) === false) {
                adjLst.set(b, [])
            }
            adjLst.get(a).push(b)
            adjLst.get(b).push(a)
        }


        const visited = new Map()

        function dfs(node, parent) {

            visited.set(node, true)

            for (const neighbor of adjLst.get(node) ?? []) {
                if (neighbor === parent) {
                    continue
                }
                if (visited.get(neighbor) === true) {
                    return false
                }
                if (dfs(neighbor, node) === false) {
                    return false
                }
            }

            return true
        }

        if (dfs(0, -1) === false) {
            return false
        }

        let visitedCount = visited.keys().reduce((acc, curr) => acc += 1, 0)
        console.log(visitedCount)
        return visitedCount === n



    }
}
