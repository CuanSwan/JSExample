var todoArray = []

var todoList = document.getElementById("todo");
var button  = document.getElementById("button");

button.addEventListener("click", handleClick)
function handleClick(){
    var itemToAdd = document.getElementById("item");
    if (itemToAdd.value === ""){
        alert("List item can't be empty")
        return
    }
    if (todoArray.includes(itemToAdd.value)){
        alert("No duplicate items")
        return
    }
    todoArray.push(itemToAdd.value)
    renderItems()
    console.log(todoArray)
}

function renderItems() {
    todoList.innerHTML = "";
    for (let i =0; i< todoArray.length; i++){
        var listItem = document.createElement("li")
        listItem.innerHTML = todoArray[i]
        todoList.appendChild(listItem)
    }
}