let tagTime = document.querySelector(".time")


function currentTime() {
    let date = new Date()
    console.log(date)
    console.log(date.getHours())
    console.log(date.getMinutes())
    console.log(date.getSeconds())

    tagTime.innerHTML = date.getHours( ) + ":" +date.getMinutes() + ":" + date.getSeconds()
    setTimeout(currentTime, 1000)
}  

currentTime()


