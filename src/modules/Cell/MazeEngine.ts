import Cell from "./Cell";
import p5 from "p5";

class MazeEngine {

    nCell: number
    grid: Cell[][]
    p: p5

    constructor(nCell: number, grid: Cell[][], p: p5) {
        this.nCell = nCell
        this.grid = grid
        this.p = p
    }

    randomBool(): boolean { return this.p.random(1) < 0.5; }


    createGrid(grid: Cell[][], nCell: number) {
        for (let x = 0; x < nCell; x++) {
            grid[x] = [];
            for (let y = 0; y < nCell; y++) {

                grid[x][y] = new Cell(true, true, true, true, this.p, [x, y])

                // grid[i][j] = new Cell(
                //     this.randomBool(p),
                //     this.randomBool(p),
                //     this.randomBool(p),
                //     this.randomBool(p), 
                //     p
                // )

            }
        }
    }


    // draws cell with 4 lines / and a noSTroke sqaure to canvas
    draw(cellSize: number, current?: Cell) {
        for (let x = 0; x < this.nCell; x++) {
            for (let y = 0; y < this.nCell; y++) {
                this.grid[x][y].show(cellSize * x, cellSize * y, cellSize)
            }
        }

        if (current) {
            current.highlight(
                current.pos[0] * cellSize,
                current.pos[1] * cellSize,
                cellSize,
                255
            )
        }
    }


    checkNeighbour(current: Cell): Cell | undefined {

        let possibleNeighbours: Cell[] = []

        // Current cell position
        let [x, y] = current.pos

        let checkPos: number[][] = [
            [x + 1, y],
            [x - 1, y],
            [x, y + 1],
            [x, y - 1],
        ]


        // Put unvisted neighbours to Stack
        for (const [nx, ny] of checkPos) {

            // Inside bounds?
            if (
                nx >= 0 && nx < this.nCell &&
                ny >= 0 && ny < this.nCell
            ) {

                let neighbour = this.grid[nx][ny]

                // Only unvisited neighbours allowed
                if (!neighbour.visited) {
                    possibleNeighbours.push(neighbour)
                }
            }
        }

        // No neighbours available
        if (possibleNeighbours.length === 0) {
            return undefined
        }

        // Random DFS/Cell choice
        let randomIndex = this.p.floor(
            this.p.random(0, possibleNeighbours.length)
        )

        return possibleNeighbours[randomIndex]

    }

    moveNext(current: Cell, stack: Cell[]): Cell | undefined {

        // Mark Current cell as visited
        current.visited = true


        // check Neighbours
        let next = this.checkNeighbour(current)

        if (next) {

            // Push to Stack
            stack.push(current)

            current.removeWall(next)

            // curent cell = next Cell
            current = next

            return current
        }

        // No neighbour available
        return stack.pop()

    }


}

export default MazeEngine