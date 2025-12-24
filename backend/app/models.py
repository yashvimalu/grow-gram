from pydantic import BaseModel, EmailStr

class RegisterUser(BaseModel):
    type: str
    name: str | None = None
    company: str | None = None
    email: EmailStr
    password: str