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

        const queue = [[0, -1]] // node, parent

        while (queue.length !== 0) {
            const [node, parent] = queue.shift() 
            
            if (visited.get(node) === true) {
                return false
            }

            visited.set(node, true)
            for (const neighbor of adjLst.get(node) ?? []) {
                if (neighbor === parent) {
                    continue
                }
                queue.push([neighbor, node])
            }
        }
        
        return visited.keys().reduce((acc, curr) => acc += 1, 0) === n



    }
}
