import { Modal } from "bootstrap/dist/js/bootstrap.bundle.min"

async function getBook(category) {
    try{
       const response = await fetch('http://localhost:5000/category/'+category)
       const data = await response.json()
       return data
    }catch(err){
        console.log('Lỗi tại hàm getBook'+err)
    }
}

export {getBook}