import { useState } from "react"; 
import { toggledDish } from "../services/api";

function DishCard({ dish, onUpdate }) {  
    const [isUpdating, setIsUpdating] = useState(false); 

    const PublishDish = async (dishId) => {
        setIsUpdating(true); 
        try {
            await toggledDish(dishId); 
            
            if (onUpdate) {
                onUpdate();
            }
            
            alert(`${dish.dishName} status updated!`);
        } catch (error) {
            console.error("Error toggling dish:", error);
            alert("Failed to update dish status");
        } finally {
            setIsUpdating(false);  
        }
    };

    return (
        <div className="dish-card">
            <div className="dish-image">
                <img 
                    src={dish.imageUrl} 
                    alt={dish.dishName}  
                />
                <div className="dish-overlay">
                    <button 
                        className="publish-dish" 
                        onClick={() => PublishDish(dish.dishId)}  
                        disabled={isUpdating}  
                    >
                        {isUpdating ? '⏳' : (dish.isPublished ? '✅' : '❌')}
                        
                    </button>
                </div>
            </div>
            <div>
                <p>{dish.dishName}</p>
                <small style={{ 
                    color: dish.isPublished ? '#10b981' : '#f59e0b',
                    fontSize: '0.85rem'
                }}>
                    {dish.isPublished ? '● Published' : '● Draft'}
                </small>
            </div>
        </div>
    )
}

export default DishCard