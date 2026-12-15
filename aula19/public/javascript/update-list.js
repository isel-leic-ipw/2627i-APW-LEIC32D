window.addEventListener('load', loadHandler)

function loadHandler(){
    const buttonUpdate = document.querySelector('#btn_update')
    buttonUpdate.addEventListener('click', updateListHandler)
}
//PUT http://localhost:8080/api/lists/id
//{name:}
function updateListHandler(){
    const listId = document.querySelector('#list_id').value
    const listName = document.querySelector('#list_name').value 

    if(!listName){
        //document.querySelector('#message').innerText = "TextEmpty"
        document.querySelector('#message').innerHTML = 
            "<h1>TextEmpty</h1>"
        return
    } 

    const options = {
        method : "PUT",
        headers : {
            "Content-Type" : "application/json",
            "Accept" : "application/json"
        },
        body : JSON.stringify({
            name : listName
        })
    }
    fetch(`/api/lists/${listId}`, options)
        .then(resp => resp.json())
        .then(body =>{ 
            console.log(body)
            document.location.href=`/lists/${listId}`
        })
    
}