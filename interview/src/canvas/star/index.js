const ctx = document.querySelector('#star').getContext('2d')
let stars = []

function draw() {
    for (let star of stars) {
        star.draw()
        star.move()
    }
    ctx.fillStyle = 'rgba(0,0,0,0.05)'
    ctx.fillRect(0, 0, 1000, 1000)

    requestAnimationFrame(draw)
}

function rand(min, max) {
    return min + Math.random() * (max - min)
}

class Star {
    constructor(x, y, vx, vy, radius = 4) {
        this.x = x || rand(-100, 600)
        this.y = y || -20 * Math.random()
        this.vx = vx || 2 * Math.random()
        this.vy = vy || 3 * Math.random()
        this.radius = radius
        this.a = 0.01
    }

    move() {
        this.vy += this.a
        this.x += this.vx
        this.r *= 0.992
        this.y += this.vy
        if (this.x < 0) this.x = 1000
        if (this.y > 1000) {
            stars.forEach((star, i) => {
                if (this === star) {
                    stars.splice(i, 1)
                    stars.push(new Star())
                }
            })
        }
    }

    draw() {
        ctx.beginPath()
        let {x, y} = this
        const grad = ctx.createRadialGradient(x, y, 1, x, y, 18)
        grad.addColorStop(0, "rgb(193,255,255)")
        grad.addColorStop(1, "rgb(1,1,1)")
        ctx.fillStyle = grad
        ctx.arc(x, y, this.radius, 0, 2 * Math.PI)
        ctx.fill()
        ctx.closePath()
    }

}

function initStars(number) {
    for (let i = 0; i < number; i += 1) {
        stars.push(new Star(Math.floor(rand(0, 800)), Math.floor(rand(0, 100)), rand(-3, 3), rand(1, 2)))
    }
}

function main() {
    initStars(10)
    console.log(stars)
    draw()
}

main()
