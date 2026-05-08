### Core algorithm intuition

You are basically simulating:
    “A person walking through unexplored cells.”

At each step:
    mark current cell visited
    choose random unvisited neighbor
    remove wall
    push current cell to stack
    move to neighbor

If stuck:
    pop from stack
    backtrack