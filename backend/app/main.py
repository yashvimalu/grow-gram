from fastapi import FastAPI, HTTPException, Request
from .models import RegisterUser
import logging
from fastapi.middleware.cors import CORSMiddleware
from .utils.database_connectivity import get_db_connection
from .utils.security import hash_password

logging.basicConfig(level=logging.INFO)
app = FastAPI(title="GrowGram Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://127.0.0.1:8080"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/v1/user/register")
def register_user(user: RegisterUser):
    print(user)
    conn = get_db_connection()
    cursor = conn.cursor()
    print("connection successful")
    try:
        print(cursor)
        cursor.execute(
            """
            INSERT INTO grow_gram.users (user_type, name, company, email, password_hash)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (
                user.type,
                user.name,
                user.company,
                user.email,
                hash_password(user.password)
            )
        )
        print("insert successful")
        conn.commit()
        return {"message": "User registered successfully"}

    except Exception as e:
        conn.rollback()
        print(e)
        raise HTTPException(status_code=400, detail=str(e))

    finally:
        cursor.close()
        conn.close()
