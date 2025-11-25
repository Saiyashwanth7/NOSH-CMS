const BASE_URL='http://127.0.0.1:8000'

export const fetchDishes = async () => {
    try {
        const response = await fetch(`${BASE_URL}/dashboard`)
        if (!response.ok) {
            throw new Error('Failed to fetch dishes');
        }
        const dishes = await response.json()
        return dishes
    } catch (err) {
        console.error("Failed to fetch dishes....",err)
        throw err;
    }
}

export const toggledDish = async (dishId)=> {
    try {
        const response = await fetch(`${BASE_URL}/dashboard/${dishId}/toggle`,
            {method:'PUT',})
        if(!response.ok) {
            throw new Error("Failed publishing the dish :" ,err);
        }
        const data = await response.json()
        return data;

    } catch (err) {
        console.error("Error publishing the dish....",err)
        throw err;
    }
}
