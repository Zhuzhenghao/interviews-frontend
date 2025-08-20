let sun;
let moon;
let earth;

let ctx

function init() {
    sun = new Image()
    earth = new Image()
    moon = new Image()

    sun.src = 'sun.png'
    earth.src = 'earth.png'
    moon.src = 'moon.png'

    let canvas = document.querySelector('#tutorial')
    ctx = canvas.getContext('2d')

    sun.onload = function () {
        draw()
    }
}

init()

function draw() {

    // 清除所有内容
    ctx.clearRect(0, 0, 300, 300)
    ctx.drawImage(sun, 125, 130, 50, 40)
    ctx.save()
    ctx.translate(150, 150)

    ctx.beginPath();
    ctx.strokeStyle = "rgba(255,255,0,0.3)"
    ctx.arc(0, 0, 100, 0, 2 * Math.PI)
    ctx.stroke()


    let time = new Date()
    console.log(2 * Math.PI / 60 * time.getSeconds() + 2 * Math.PI / 60000 * time.getMilliseconds())
    ctx.rotate(2 * Math.PI / 60 * time.getSeconds() + 2 * Math.PI / 60000 * time.getMilliseconds())
    ctx.translate(100, 0)
    ctx.drawImage(earth, -12, -12, 25, 25)
    ctx.beginPath()
    ctx.strokeStyle = 'red'

    ctx.moveTo(0, 0); //把画笔移动到指定的坐标
    ctx.lineTo(200, 0);  //绘制一条从当

    ctx.moveTo(0, 0); //把画笔移动到指定的坐标
    ctx.lineTo(0, 200);  //绘制一条从当

    ctx.closePath();
    ctx.stroke(); //绘制路径。
    ctx.beginPath()
    ctx.strokeStyle = "rgba(255,255,255,.3)";
    ctx.arc(0, 0, 40, 0, 2 * Math.PI);
    ctx.stroke();

    ctx.rotate(2 * Math.PI / 6 * time.getSeconds() + 2 * Math.PI / 6000 * time.getMilliseconds());
    ctx.translate(40, 0);
    ctx.drawImage(moon, -3.5, -3.5, 30, 30);

    ctx.strokeStyle = 'red'
    ctx.beginPath()
    ctx.moveTo(0, 0); //把画笔移动到指定的坐标
    ctx.lineTo(200, 0);  //绘制一条从当

    ctx.moveTo(0, 0); //把画笔移动到指定的坐标
    ctx.lineTo(0, 200);  //绘制一条从当
    ctx.stroke()

    ctx.restore()

    requestAnimationFrame(draw)
}
