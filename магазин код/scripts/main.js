console.log(15)
console.log("Ilushka")

console.log("Мой возраст",15,15,15,15,15)

console.log(23-15)
console.log(23+15)
console.log(4/2)
console.log(4*2)



console.log(100 - 14 - 23 - 15 - 15)
console.log(15*15)
console.log(15+15)
console.log(15/15)



let age =   15
console.log(age)
age = 23
console.log(age)

const name = "Ilushka"
console.log(name)


let text = document.querySelector("h1")
console.log(text)

text.innerHTML = "Ilushka i love you"

text.style.color = "green"
text.style.fontSize = "100px"

text.innerText = "Приветствую на сайт Ilushki Apple Магазин"


let text2 = document.querySelector(".text")

function edit_text(){
text2.innerHTML = "Майнкрафт"
}
edit_text()

let btn = document.querySelector(".btn")
let btnFlag = false

function edit_btn(){
if(btnFlag == false){
    btn.innerHTML = "Изменено"
    btnFlag = true
} else {
    btn.innerHTML = "Кнопка"
    btnFlag = false
}
}
