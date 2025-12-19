async function getBook(categorie) {
    try{
        const response = await fetch('http://localhost:5000/category/'+categorie)
        const dataResponse = await response.json()
        return dataResponse
    }catch(err){
        console.log('Lỗi tại hàm getBook'+err)
    }
}

export {getBook}