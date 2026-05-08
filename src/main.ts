import p5 from "p5";
import Cell from "./modules/Cell";

const sketch = (p: p5) => {

  let n = 400
  let width = n
  let height = n

  let grid: Cell[][] = []
  let cellSize = 50
  let nCell = p.floor(n / cellSize)


  const randomBool = () => p.random(1) < 0.5;

  const createGrid = () => {
    for (let i = 0; i < nCell; i++) {
      grid[i] = [];
      for (let j = 0; j < nCell; j++) {
        
        grid[i][j] = new Cell(true, true, true, true, p)
        // grid[i][j] = new Cell(randomBool(),randomBool(),randomBool(),randomBool(), p)

      }
    }
  }



  p.setup = () => {
    p.createCanvas(width, height);
    createGrid()
  };

  p.draw = () => {
    p.background(0)
    
    for (let i = 0; i < nCell; i++) {
      for (let j = 0; j < nCell; j++) {
          grid[i][j].show(cellSize*i,cellSize*j,cellSize)
      }
    }
  };

};


new p5(sketch);
