init();

function init() {
    let canvas = document.querySelector("#solar");
    let ctx = canvas.getContext("2d");
    setInterval(() => {
        draw(ctx);
    }, 1000)
}

function draw(ctx) {
    ctx.clearRect(0, 0, 300, 300); //清除所有内容
    ctx.save()
    ctx.translate(150, 150)

    for (let i = 0; i < 60; i++) {
        drawMinute(ctx, Math.PI / 30 * i)
    }

    for (let i = 0; i < 12; i++) {
        drawLine(ctx, Math.PI / 6 * i)
    }

    for (let i = 0; i < 4; i++) {
        drawHour(ctx, Math.PI / 2 * i)
    }

    drawTimeHour(ctx)

    drawTimeMinute(ctx)

    drawTimeSecond(ctx)

    ctx.restore()
}

function drawMinute(ctx, angle) {
    ctx.save()
    ctx.rotate(angle)
    ctx.translate(0, -100)
    ctx.fillStyle = "gray"
    ctx.fillRect(0, 0, 2, 20)
    ctx.restore()
}

function drawLine(ctx, angle) {
    ctx.save()
    ctx.rotate(angle)
    ctx.translate(0, -100)
    ctx.fillStyle = "red"
    ctx.fillRect(0, 0, 2, 20)
    ctx.restore()
}

function drawHour(ctx, angle) {
    ctx.save()
    ctx.rotate(angle)
    ctx.translate(0, -110)
    ctx.fillStyle = "blue"
    ctx.fillRect(0, 0, 3, 30)
    ctx.restore()
}

function getHourAngle(time = Date.now()) {
    const hour = new Date(time).getHours() + new Date(time).getMinutes() / 60 + new Date(time).getSeconds() / 3600
    return (Math.PI / 6) * hour
}

function getMinuteAngle(time = Date.now()) {
    const minute = new Date(time).getMinutes() + new Date(time).getSeconds() / 60
    console.log(minute)
    return (Math.PI / 30) * minute
}

function getSecondAngle(time = Date.now()) {
    const second = new Date(time).getSeconds()
    return (Math.PI / 30) * second
}

function drawTimeHour(ctx) {
    ctx.save()
    ctx.rotate(-Math.PI / 2 + getHourAngle())
    ctx.fillStyle = 'green'
    ctx.fillRect(0, 0, 50, 2)
    ctx.restore()
}

function drawTimeMinute(ctx) {
    ctx.save()
    ctx.rotate(-Math.PI / 2 + getMinuteAngle())
    ctx.fillStyle = 'yellow'
    ctx.fillRect(0, 0, 65, 2)
    ctx.restore()
}

function drawTimeSecond(ctx) {
    ctx.save()
    ctx.rotate(-Math.PI / 2 + getSecondAngle())
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, 90, 2)
    ctx.restore()
}

