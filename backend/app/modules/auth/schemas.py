from pydantic import BaseModel, EmailStr
from typing import Optional
from enum import Enum
from app.modules.auth.models import UserRole

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    job_title: Optional[str] = None
    role: UserRole = UserRole.USER

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse
