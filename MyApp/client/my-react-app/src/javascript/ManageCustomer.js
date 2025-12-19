async function getAdminUser() {
    try{
        const response = await fetch('http://localhost:5000/getAdminUser')
        const dataResponse = await response.json()
        return dataResponse
    }catch(err){
        console.log('Lỗi tại hàm getAdminUser'+err)
    }
}

export {getAdminUser}