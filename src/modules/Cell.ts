import p5 from "p5"

class Cell {

    // Walls
    top: boolean
    right: boolean
    bottom: boolean
    left: boolean

    p: p5

    constructor(
        top: boolean,
        right: boolean,
        bottom: boolean,
        left: boolean,
        p: p5,
    ) {
        this.top = top
        this.right = right
        this.bottom = bottom
        this.left = left
        this.p = p
    }


    show(x: number, y: number,size: number) {

        this.p.stroke(255,255,255)
        this.p.strokeWeight(2)

        if (this.top) {
            this.p.line(x,y,x+size,y)
        }

        if (this.right) {
            this.p.line(x+size,y,x+size,y+size)
        }

        if (this.bottom) {
            this.p.line(x, y + size, x + size, y + size)
        }

        if (this.left) {
            this.p.line(x, y, x, y + size)
        }

    }

}

export default Cell