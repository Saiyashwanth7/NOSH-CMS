from database import Base
from sqlalchemy import String,Integer,Boolean,Column

"""`dishId` (unique identifier)
- `dishName` (string)
- `imageUrl` (string)
- `isPublished` (boolean)"""

class DashBoard(Base):
    __tablename__='dashboard'
    dishId=Column(Integer,index=True,primary_key=True) 
    dishName=Column(String)
    imageUrl=Column(String)
    isPublished=Column(Boolean,default=False)