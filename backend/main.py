from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware  # ← ADD THIS IMPORT
from database import Base, engine, LocalSession
from sqlalchemy.orm import Session
import socketio
import models
from typing import *
from models import DashBoard
from pydantic import BaseModel, Field

models.Base.metadata.create_all(bind=engine)

def get_db():
    db = LocalSession()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

app = FastAPI(title='DashBoard')

# 🔥 ADD THIS ENTIRE SECTION - CRITICAL!
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",      # Vite dev server
        "http://127.0.0.1:5173",      # Alternative localhost
        "http://localhost:3000",      # Create React App (if you switch)
    ],
    allow_credentials=True,
    allow_methods=["*"],              # Allows GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],              # Allows all headers
)

class DishDetails(BaseModel):
    dishName: Annotated[str, Field(min_length=2)]
    imageUrl: Annotated[str, Field(min_length=4)]
    isPublished: Annotated[bool, Field(default=False)]

@app.get('/')
async def health_check():
    return {'Health Check': 'Works'}

@app.get('/dashboard')
async def dishes_list(db: db_dependency):
    dishes = db.query(DashBoard).all()
    return [
        {
            "dishId": dish.dishId,
            "dishName": dish.dishName,
            "imageUrl": dish.imageUrl,
            "isPublished": dish.isPublished
        }
        for dish in dishes
    ]

@app.post('/dashboard')
async def add_dish(db: db_dependency, dish_details: DishDetails):
    new_dish = DashBoard(**dish_details.model_dump())
    db.add(new_dish)
    db.commit()
    db.refresh(new_dish)
    return {
        "dishId": new_dish.dishId,
        "dishName": new_dish.dishName,
        "imageUrl": new_dish.imageUrl,
        "isPublished": new_dish.isPublished
    }

@app.put('/dashboard/{dish_id}/toggle')
async def toggle(db: db_dependency, dish_id: int):
    dish = db.query(DashBoard).filter(DashBoard.dishId == dish_id).first()
    if dish:
        dish.isPublished = not dish.isPublished
        db.commit()
        db.refresh(dish)
        return {
            "dishId": dish.dishId,
            "dishName": dish.dishName,
            "imageUrl": dish.imageUrl,
            "isPublished": dish.isPublished
        }
    return {"Error": "DishId not found"}