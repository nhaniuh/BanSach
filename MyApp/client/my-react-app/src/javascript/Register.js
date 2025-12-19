export default async function register(data) {
    try {
        const user = await fetch('http://localhost:5000/register', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        return await user.json()
        
    } catch (err) {
        console.log('Loi')
    }
}