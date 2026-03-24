changeBtn = function() {
    document.getElementById("para").innerHTML = "You have clicked the button";
    document.getElementById("btn1").textContent = "Clicked";
}

showName = function(){
    const name = document.getElementById("input1").value;
    document.getElementById("heading").innerHTML = " Hello ," + name;
}

// document.getElementById("btn2").addEventListener("click", function() {
//     showName();
// });
