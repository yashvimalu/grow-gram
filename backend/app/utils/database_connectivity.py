import psycopg2
import os

def get_db_connection():
    return psycopg2.connect(
        host="localhost",
        database="grow-gram",
        user="postgres",
        password="Y@shv1postgres",
        port=5432
    )
