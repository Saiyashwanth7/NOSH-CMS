import { useState, useEffect } from "react";
import { fetchDishes } from "../services/api";
import DishCard from "../components/DishCard";

function Home() {
    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchquery, setSrchquery] = useState("");

    // Load dishes function
    const loadDishes = async (showLoader = false) => {
        try {
            if (showLoader) setLoading(true); // Only show loader on first load
            
            const data = await fetchDishes();
            setDishes(data);
        } catch (error) {
            console.error('Error loading dishes:', error);
        } finally {
            if (showLoader) setLoading(false);
        }
    };

    useEffect(() => {
        // Initial load with spinner
        loadDishes(true);
        
        // 🔥 Silent refresh every 5 seconds
        const interval = setInterval(() => {
            loadDishes(false); // No spinner, just updates data
        }, 5000);
        
        // Cleanup
        return () => clearInterval(interval);
    }, []);

    // Filter dishes (search query is preserved!)
    const filteredDishes = dishes.filter(dish =>
        dish.dishName.toLowerCase().includes(searchquery.toLowerCase())
    );

    if (loading) {
        return <div className="loading">Loading dishes...</div>;
    }

    return (
        <div className="home">
            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                <input 
                    type="text" 
                    placeholder="Search for dishes..." 
                    className="search-input" 
                    value={searchquery}
                    onChange={(e) => setSrchquery(e.target.value)}
                    // ✅ Search input is NOT affected by polling!
                />
            </form>

            <div className="dish-grid">
                {filteredDishes.map((dish) => (
                    <DishCard 
                        dish={dish} 
                        key={dish.dishId}
                        onUpdate={() => loadDishes(false)}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;