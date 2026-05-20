const cl= console.log;
todoArr=[
    {
        todoItem: 'Angular',
        todoId: '123'

    },
     {
        todoItem: 'JS',
        todoId: '123'

    }
]




function createCards(arr){

    let result= `<ul class="list-group">`;

    arr.forEach(ele =>{
        result+=

`<li class="list-group-item d-flex justify-content-between align-item-center">
    <strong>${ele.todoItem}</strong>

    <div class="fa-2x">
        <i class="fa-solid fa-pen-to-square text-success"></i>
        <i class="fa-solid fa-trash-can text-danger"></i>

    </div>
</li>`
    })
let todoContainer = document.getElementById('todoContainer');

    todoContainer.innerHTML = result;



result+=`</ul>`
}
createCards(todoArr)

function onremove(ele){
    let removeId = ele.closest('li').id

    let getconfirm = confirm('Are you sure you want to remove?')

    if(getconfirm){
        let index = todoArr.findIndex(ele => ele.todoId == removeId)

        let removeObj = todoArr.splice(index,1)

        ele.closest('li').remove()
        
    }

}

