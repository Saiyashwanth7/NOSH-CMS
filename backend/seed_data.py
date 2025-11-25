from database import LocalSession
from models import DashBoard


def seed_database():
    db = LocalSession()

    # Check if data already exists
    if db.query(DashBoard).count() > 0:
        print("Database already has data!")
        return

    # Sample dishes
    dishes = [
        {
            "dishName": "Jeera Rice",
            "dishId": "1",
            "imageUrl": "https://nosh-assignment.s3.ap-south-1.amazonaws.com/jeera-rice.jpg",
            "isPublished": True,
        },
        {
            "dishName": "Paneer Tikka",
            "imageUrl": "https://nosh-assignment.s3.ap-south-1.amazonaws.com/paneer-tikka.jpg",
            "isPublished": True,
        },
        {
            "dishName": "Rabdi",
            "imageUrl": "https://nosh-assignment.s3.ap-south-1.amazonaws.com/rabdi.jpg",
            "isPublished": True,
        },
        {
            "dishName": "Chicken Biryani",
            "imageUrl": "https://nosh-assignment.s3.ap-south-1.amazonaws.com/chicken-biryani.jpg",
            "isPublished": True,
        },
        {
            "dishName": "Alfredo Pasta",
            "imageUrl": "https://nosh-assignment.s3.ap-south-1.amazonaws.com/alfredo-pasta.jpg",
            "isPublished": True,
        },
    ]

    for dish_data in dishes:
        dish = DashBoard(**dish_data)
        db.add(dish)

    db.commit()
    print(f"✅ Added {len(dishes)} dishes to database!")
    db.close()


if __name__ == "__main__":
    seed_database()
