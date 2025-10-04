let todo = [];
let req = prompt("Plese enter your request");
console.log(req);

while(true){
    if(req == "quit"){
        console.log("quiting todo app");
        break;  
    }
    if(req == "list"){
        console.log("________________");
        for(let i = 0;  i < todo.length; i++){
            console.log(i, todo[i]);
        }
        console.log("________________");
    }
    else if(req == "add"){
        let task = prompt("Enter the task tou want to add");
        todo.push(task);
        console.log("task added");

    }
    else if(req ="delete"){
        let indx = prompt("Enter the task index");
        todo.splice(indx,1);
        console.log("task deleted");
    }
    else{
        console.log("Wrong request");
    }
    req = prompt("Plese enter your request");

    
}
