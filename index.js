import express, {json} from "express"

let books = [
 { id: 1, title: "Egri csillagok", author: "Gárdonyi Géza", available: 3 },
 { id: 2, title: "Pál utcai fiúk", author: "Molnár Ferenc", available: 2 },
 { id: 3, title: "Tüskevár", author: "Fekete István", available: 4 },
 { id: 4, title: "Harry Potter", author: "J K Rowling", available: 0 }
];

const PORT = 8000
const app = express()
app.use(json())

app.get("/books", (req, res)=>{
    if(books.length == 0){
        return res.status(200).json({msg:"A kosár üres"})
    }
    return res.status(200).json({books})
})

app.post("/books", (req, res)=>{
    const {id, title, author, available} = req.body
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex == -1){
        books.push({id, title, author, available})
    }
    return res.status(201).json({msg:"Könyv hozzáadva! " + books.at(-1).title})
})

app.delete("/books/:id", (req, res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex == -1){
        return res.status(404).json({msg:"Nincs ilyen könyv!"})
    }
    const toroltKonyv = books.at(itemIndex)
    books = books.filter(obj=>obj.id!=id)
    return res.status(200).json({msg:"Könyv törölve! " + toroltKonyv.title})
})

app.patch("/books/borrow/:id", (req, res)=>{
    
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex == -1){
        return res.status(404).json({msg:"Nincs ilyen könyv!"})
    }else if (books[itemIndex].available == 0){
        return res.status(400).json({msg:"Nincs több elérhető példány!"})
    }else {
        const ujDb = --books[itemIndex].available
        return res.status(200).json({msg:"Kikölcsönözve: " + books[itemIndex].title + ", elérhető: " + ujDb})
    }
})

app.patch("/books/return/:id", (req, res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex == -1){
        return res.status(404).json({msg:"Nincs ilyen könyv!"})
    }else{
        const ujDb = ++books[itemIndex].available
        return res.status(200).json({msg:"Visszahozva: "+ books[itemIndex].title + ", elérhető: " + ujDb})
    }
})

app.get("/books/available", (req, res)=>{
    const totalAvailable = books.reduce((acc, obj)=> obj.available + acc, 0)
    if(totalAvailable == 0){
        return res.status(200).json({msg:"Jelenleg nincs elérhető könyv!"})
    }else{
        
        return res.status(200).json(books.filter(obj=>obj.available>0))
    }
})


app.listen(PORT, ()=>console.log("Server is listening on port "  + PORT))