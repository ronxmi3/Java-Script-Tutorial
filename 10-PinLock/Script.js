const digitbuttons = document.querySelectorAll(".PLG")
const SpecButtons = document.querySelectorAll(".BRG") 
DisplayingBar = document.querySelector(".Display")
let pin = ""
const correctpin = "3637896"

digitbuttons.forEach(button => {
    button.addEventListener('click',()=> {
        pin += button.innerText;
        DisplayingBar.value = pin
    })
}) 
SpecButtons.forEach(button => {
    button.addEventListener('click' , () => {
        if (button.innerText === 'Del'){
            pin = pin.slice(0,-1)
            DisplayingBar.value = pin 
        }else {
            if (pin === "3637896"){
                DisplayingBar.value = "SUCCESS!"
                pin = ""
                BarReset()
            }else {
                DisplayingBar.value = "FAILURE!"
                BarReset()
            }
        }
    } )
})

function BarReset(){
    setTimeout(() => {
                    DisplayingBar.value = "The Bar Is About To Reset!"
                }, 2000);
                setTimeout(() => {
                    DisplayingBar.value = ""
                    pin = ""
                }, 4000);
}