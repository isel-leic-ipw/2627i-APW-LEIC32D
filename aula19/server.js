import express from 'express'

import data from './lists-data.js'
//import data from './lists-data-elastic.js'
import {servicesFunction} from "./lists-services.js"
import {apiFunction} from './lists-api.js'
import {webSiteFunction} from './lists-web-site.js'
import {authWebSiteFunction} from './auth-web-site.js'

const services = servicesFunction(data)
const api = apiFunction(services)
const webSite = webSiteFunction(services)
const authWebSite = authWebSiteFunction(services)

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended : false})) //forms
app.use(express.static("./public"))

app.set('view engine', 'hbs');

app.get("/api/lists", api.getLists)
app.get("/api/lists/:listId", api.getList)
app.post("/api/lists", api.createList)
app.put("/api/lists/:listId", api.updateList)
app.delete("/api/lists/:listId", api.deleteList)

app.post("/api/lists/:listId/items", api.addItem)
app.delete("/api/lists/:listId/items/:itemId", api.removeItem)


app.get("/login", authWebSite.getLogin)
app.post("/logout", authWebSite.postLogout)
app.post("/login", authWebSite.postLogin)

app.get("/", webSite.home)
app.get("/lists", webSite.getLists)
app.get("/lists/:listId", webSite.getList)
app.get("/createListView", webSite.createListView)
app.post("/lists", webSite.createList)

app.get("/lists/:listId/update", webSite.updatelistView)

app.listen(8080, ()=>console.log("Listenning"))



