import express from "express"
import {dataconnection} from "./database/connectoin.js"
import userRouter from "./module/users/user.controller.js"
import blogRouter from "./module/blog/blog.controller.js"


export const run =()=>{
    let app =express()
    app.use(express.json())
    app.use(userRouter)
    app.use(blogRouter)

    dataconnection()
    
    app.listen(3000,
        console.log("server is runing")
    )
}
