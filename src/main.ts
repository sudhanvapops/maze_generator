import p5 from "p5";
import Cell from "./modules/Cell/Cell";
import MazeEngine from "./modules/Cell/MazeEngine";

const sketch = (p: p5) => {

    let n = 600
    let width = n
    let height = n

    let grid: Cell[][] = []
    let cellSize = 50
    let nCell = p.floor(n / cellSize)
    let startCell: Cell
    let cellAction = new MazeEngine(nCell, grid, p)

    let start: [number, number] = [p.floor(p.random(0, nCell)), p.floor(p.random(0, nCell))]

    let stack: Cell[] = []

    p.setup = () => {

        p.createCanvas(width, height);
        // p.frameRate(5)

        cellAction.createGrid(grid, nCell)

        // In grid system access Y and then X
        // But i did opposite every where X , Y
        startCell = grid[start[0]][start[1]]
        p.print(start)
    };


    p.draw = () => {
        p.background(0)

        cellAction.draw(cellSize, startCell)

        // Move to next Cell
        let next = cellAction.moveNext(startCell, stack)

        // Finished
        if (!next) {
            // p.noLoop()

            p.background(0)
            cellAction.draw(cellSize, next)
            startCell.highlight(
                startCell.pos[0] * cellSize,
                startCell.pos[1] * cellSize,
                cellSize,
                100
            )

            return
        }

        startCell = next
    };

};


new p5(sketch);
