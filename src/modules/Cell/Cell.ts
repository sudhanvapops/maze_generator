import p5 from "p5"

class Cell {

    // Walls
    top: boolean
    right: boolean
    bottom: boolean
    left: boolean

    p: p5

    fillColor: number[] = [0, 0, 0]
    visited: boolean

    pos: [number, number]

    constructor(
        top: boolean,
        right: boolean,
        bottom: boolean,
        left: boolean,
        p: p5,
        pos: [number, number]
    ) {
        this.top = top
        this.right = right
        this.bottom = bottom
        this.left = left
        this.p = p
        this.visited = false
        this.pos = pos
    }


    show(x: number, y: number, size: number) {

        this.p.push()

        this.p.stroke(255, 255, 255)
        this.p.strokeWeight(2)

        if (this.top) {
            this.p.line(x, y, x + size, y)
        }

        if (this.right) {
            this.p.line(x + size, y, x + size, y + size)
        }

        if (this.bottom) {
            this.p.line(x, y + size, x + size, y + size)
        }

        if (this.left) {
            this.p.line(x, y, x, y + size)
        }

        this.p.pop()

    }


    removeWall(next: Cell) {

        let dx = next.pos[0] - this.pos[0]
        let dy = next.pos[1] - this.pos[1]


        if (dx == 1) {
            // next is Right
            this.right = false
            next.left = false

        } else if (dx == -1) {
            // next is Left
            this.left = false
            next.right = false

        } else if (dy == 1) {
            // next is Bottom
            this.bottom = false
            next.top = false

        } else if (dy == -1) {
            // next is Top
            this.top = false
            next.bottom = false
        }

    }


    highlight(x: number, y: number, size: number,a: number) {
        this.p.push()
        this.p.noStroke()
        this.p.fill(0, 255, 0,a)
        this.p.square(x, y, size)
        this.p.pop()
    }

}

export default Cell