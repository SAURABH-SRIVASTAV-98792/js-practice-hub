let todoList = [
    {
        item: "Buy Milk",
        dueDate: "4/10/2022"

}, 
{
item: "Go Home",
dueDate: "5/1/2023" 
}, {
    item: "Drink Milk",
    dueDate: "8/2/2023"
}
];
displayItems();
function addToDo(){
    let inputElement = document.querySelector('#todo-input');
     let dateElement = document.querySelector('#todo-date');
    let todoItem = inputElement.value;
    let todoDate = dateElement.value;
    todoList.push({item: todoItem, dueDate: todoDate});
    inputElement.value = '';
    dateElement.value = '';
    displayItems();
}

function displayItems(){
    let containerElement = document.querySelector('.todo-container');
 let newHtml = '';
    for(let i =0; i< todoList.length; i++){
        let item = todoList[i].item;
        let dueDate = todoList[i].dueDate;
        newHtml += `
        
        <span> ${item} </span>
        <span> ${dueDate} </span>
        <button class = "btn-delete" onclick = "todoList.splice(${i} , 1);
        displayItems();"
        > Delete </button>
        
        `;
        containerElement.innerHTML = newHtml;

    }
}