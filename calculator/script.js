let display = document.getElementById("display");

let buttons = document.querySelectorAll("button");

for(let i = 0; i < buttons.length; i++){

    buttons[i].addEventListener("click", function(){

        let value = buttons[i].innerText;

        if(value === "C"){
            display.value = "";
        }

        else if(value === "="){

            let expression = display.value;

            if(expression.includes("+")){
                let nums = expression.split("+");
                display.value = Number(nums[0]) + Number(nums[1]);
            }

            else if(expression.includes("-")){
                let nums = expression.split("-");
                display.value = Number(nums[0]) - Number(nums[1]);
            }

            else if(expression.includes("*")){
                let nums = expression.split("*");
                display.value = Number(nums[0]) * Number(nums[1]);
            }

            else if(expression.includes("/")){
                let nums = expression.split("/");
                display.value = Number(nums[0]) / Number(nums[1]);
            }
        }

        else{
            display.value += value;
        }

    });

}