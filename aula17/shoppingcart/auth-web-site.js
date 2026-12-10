export function authWebSiteFunction(services){
   
    function getLogin(req, resp){
        resp.render('login')
    }

    function postLogin(req, resp){
        const name = req.body.name
        const password = req.body.password

        console.log(`login  ${req.body.name}`)
        services
            .validateUser(name, password)
            .then(user => {
                console.log("validateUser RESULT", user)
                resp.setHeader('Set-Cookie',
                                `lists-auth=${user.token}; \
                                 //HttpOnly; \
                                 //Secure; \
                                 Max-Age=3600; \
                                 Path=/`);
                resp.redirect('/')
            })// TODO 
            .catch((error)=>{
                console.log(error)
                resp.status(401).send("Couldnt authenticate")
            })
    }

    function postLogout(req, resp){
        resp.setHeader('Set-Cookie',
                        'lists-auth=; HttpOnly; Max-Age=0; Path=/');
        resp.redirect('/')   
    }

    return {
        getLogin,
        postLogin,
        postLogout,
        
    }
}

export default authWebSiteFunction