const jsonServer= require('json-server')
const medicineSever= jsonServer.create()
const router = jsonServer.router('db.json')
const middleware =jsonServer.defaults()

const PORT=3000

medicineSever.use(middleware)
medicineSever.use(router)

medicineSever.listen(PORT,()=>{
    console.log(`medicine-sever started running at PORT:${PORT} successfully...npm`)
})