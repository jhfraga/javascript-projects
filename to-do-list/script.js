document.querySelector('#push').onclick = function(){
    if(document.querySelector('#newtask input').value.lenght == 0){
        alert("Please Enter a Task")
    }
}