import p5 from "p5";
import Cell from "./modules/Cell/Cell";
import MazeEngine from "./modules/Cell/MazeEngine";

const sketch = (p: p5) => {


    let grid: Cell[][] = []

    let cellSize = 50
    let canvasSize = 600
    let fps = 60

    let nCell = 0

    let startCell: Cell
    let cellAction = new MazeEngine(nCell, grid, p)

    let start: [number, number] = [p.floor(p.random(0, nCell)), p.floor(p.random(0, nCell))]

    let stack: Cell[] = []


    const initMaze = () => {

        grid = []
        stack = []

        const canvasInput =
            document.getElementById("canvasSize") as HTMLInputElement

        const cellInput =
            document.getElementById("cellWidth") as HTMLInputElement

        const frameInput =
            document.getElementById("frameRate") as HTMLInputElement

        canvasSize = Number(canvasInput.value)

        cellSize = Number(cellInput.value)

        fps = Number(frameInput.value)

        nCell = p.floor(canvasSize / cellSize)

        p.frameRate(fps)

        p.resizeCanvas(canvasSize, canvasSize)

        cellAction = new MazeEngine(nCell, grid, p)

        cellAction.createGrid(grid, nCell)

        let start: [number, number] = [
            p.floor(p.random(0, nCell)),
            p.floor(p.random(0, nCell))
        ]

        startCell = grid[start[0]][start[1]]

        p.loop()
    }


    p.setup = () => {


        let canvas = p.createCanvas(canvasSize, canvasSize);
        canvas.parent("app")
        initMaze()

        const applyBtn =
            document.getElementById("applyBtn")

        const restartBtn =
            document.getElementById("restartBtn")

        applyBtn?.addEventListener("click", () => {
            initMaze()
        })

        restartBtn?.addEventListener("click", () => {
            initMaze()
        })
        
        // In grid system access Y and then X
        // But i did opposite every where X , Y
        // startCell = grid[start[0]][start[1]]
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
