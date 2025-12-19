async function getTotalData() {
    try{
        const response = await fetch('http://localhost:5000/getTotalData')
        return response.json()
    }catch(err){
        console.log('Lỗi tại hàm getTotalData tại file adminReports'+err)
    }
}

export {getTotalData}