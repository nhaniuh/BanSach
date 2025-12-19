const id = localStorage.getItem('id')

async function getOrders() {
    try{
        const response = await fetch('http://localhost:5000/getOrder/'+id)
        const dataResponse = await response.json()
        return dataResponse
    }catch(err){
        console.log('Lỗi tại hàm getOrders'+err)
    }
}

export {getOrders}