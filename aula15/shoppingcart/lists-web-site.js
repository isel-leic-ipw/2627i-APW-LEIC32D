import {getToken,setToken} from "./token-manager.js"


export function webSiteFunction(services) {

    setToken("3fa85f64-5717-4562-b3fc-2c963f66afa6")

    async function home(request, response) {
        response.render("home")
    }

    async function getLists(request, response) {
        const user = await services.getUser(getToken())
        const lists = await services.getLists(user.id)
        response.render("lists", { lists })

    }

    async function getList(request, response) {
        const user = await services.getUser(getToken())
        const list = await services.getList(user.id, request.params.listId)
        response.render("list-details", { list })
    }

    function createListView(req, resp) {
        resp.render("create-list")
    }

    async function createList(req, resp) {
        const user = await services.getUser(getToken())
        const list = await services.createList(user.id, req.body.name)
        console.log("Create Lists", list)
        
        resp.redirect(303, `/lists/${list.id}` )
        //resp.status(303).set("location", `/lists/${list.id}`)
        //resp.end()
    }

    return {
        getLists,
        getList,
        home,
        createListView,
        createList
    }

}



