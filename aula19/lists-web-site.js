
export function webSiteFunction(services) {

    function getToken(request){
        const cookies = request.headers.cookie
        const token = cookies
                        ?.split(";")
                        .map(cookie => cookie.trim())
                        .find(cookie => cookie.startsWith('lists-auth='))
                        ?.slice('lists-auth='.length);
        return token
    }

    async function home(request, response) {
        const user = await services.getUser(getToken(request))
        response.render("home", {name: user?.name})
    }

    async function getLists(request, response) {
        const user = await services.getUser(getToken(request))
        const lists = await services.getLists(user.id)
        response.render("lists", { lists })

    }

    async function getList(request, response) {
        const user = await services.getUser(getToken(request))
        const list = await services.getList(user.id, request.params.listId)
        response.render("list-details", { list })
    }

    function createListView(req, resp) {
        resp.render("create-list")
    }

    async function createList(req, resp) {
        const user = await services.getUser(getToken(request))
        const list = await services.createList(user.id, req.body.name)
        console.log("Create Lists", list)
        
        resp.redirect(303, `/lists/${list.id}` )
        //resp.status(303).set("location", `/lists/${list.id}`)
        //resp.end()
    }

     function updatelistView(req, resp){
        //TODO obter a lista e passar para o template
        resp.render("update-list", {list : {id : req.params.listId}})
    }

    return {
        getLists,
        getList,
        home,
        createListView,
        createList,
        updatelistView
    }

}



