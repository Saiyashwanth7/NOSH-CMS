import { useState, useEffect } from "react";
import { fetchDishes } from "../services/api";
import DishCard from "../components/DishCard";

function Published() {
    const [publishedDishes, setPublishedDishes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPublishedDishes();
    }, []);

    const loadPublishedDishes = async () => {
        try {
            setLoading(true);
            const data = await fetchDishes();
            // Filter only published dishes
            const published = data.filter(dish => dish.isPublished === true);
            setPublishedDishes(published);
        } catch (error) {
            console.error('Error loading published dishes:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading published dishes...</div>;
    }

    if (publishedDishes.length === 0) {
        return (
            <div className="published-empy">
                <h1>Nothing published yet! Start publishing dishes from the home page.</h1>
            </div>
        );
    }

    return (
        <div className="home">
            <h2 className="text-center mb-lg">Published Dishes ({publishedDishes.length})</h2>
            <div className="dish-grid">
                {publishedDishes.map((dish) => (
                    <DishCard 
                        dish={dish} 
                        key={dish.dishId}
                        onUpdate={loadPublishedDishes}
                    />
                ))}
            </div>
        </div>
    );
}

export default Published;