async function getOrder() {
    try{
        const response = await fetch('http://localhost:5000/order')
        const dataResponse = await response.json()
        return dataResponse
    }catch(err){
        console.log('Lỗi tại hàm getOrder'+err)
    }
}

export {getOrder}