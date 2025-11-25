import DishCard from "../components/DishCard"
import { useState, useEffect } from "react"
import '../navbar.css'
import { fetchDishes } from "../services/api"

function Home() {
    const [searchquery, setSrchquery] = useState("")
    const [dish_list, setDishList] = useState([])
    const [err, setErr] = useState(null)
    const [loading, setLoading] = useState(true)

    // 🔥 Extract this as a separate function so DishCard can call it
    const loadDishes = async () => {
        try {
            setLoading(true)
            const fetching_dishes = await fetchDishes()
            setDishList(fetching_dishes)
            setErr(null)
        } catch (error) {
            console.error("Failed to fetch dishes:", error)
            setErr("Failed to load dishes. Make sure your backend is running on port 8000.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadDishes()  // Call it on mount
    }, [])

    const handlesearchquery = (e) => {
        e.preventDefault()
    }

    const filteredDishes = dish_list.filter(dish =>
        dish.dishName.toLowerCase().includes(searchquery.toLowerCase())
    )

    if (loading) {
        return (
            <div className="loading">
                <p>Loading dishes...</p>
            </div>
        )
    }

    if (err) {
        return (
            <div className="empty-state">
                <p style={{ color: 'red' }}>{err}</p>
                <button 
                    onClick={loadDishes}  // 🔥 Call loadDishes instead of reload
                    className="search-button"
                    style={{ marginTop: '1rem' }}
                >
                    Retry
                </button>
            </div>
        )
    }

    return (
        <>
            <div className="home">
                <form className="search-form" onSubmit={handlesearchquery}>
                    <input 
                        type="text" 
                        placeholder="Search for dishes..." 
                        className="search-input" 
                        value={searchquery}
                        onChange={(e) => setSrchquery(e.target.value)}
                    />
                    <button type="submit" className="search-button">Search</button>
                </form>

                {filteredDishes.length === 0 ? (
                    <div className="empty-state">
                        <p>No dishes found matching "{searchquery}"</p>
                    </div>
                ) : (
                    <div className="dish-grid">
                        {filteredDishes.map((dish) => (
                            <DishCard 
                                dish={dish} 
                                key={dish.dishId}
                                onUpdate={loadDishes}  // 🔥 Pass refresh function
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}

export default Home