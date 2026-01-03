from app.database import SessionLocal
from sqlalchemy import text
import pandas as pd

def show_data():
    db = SessionLocal()
    try:
        # Query all users
        result = db.execute(text("SELECT id, email, full_name, role, job_title, hashed_password FROM users"))
        users = result.fetchall()
        
        with open("db_dump.txt", "w") as f:
            f.write("\n--- DATA STORED IN YOUR MYSQL DATABASE ---\n")
            f.write(f"{'ID':<5} {'EMAIL':<25} {'ROLE':<10} {'JOB TITLE':<20} {'HASHED PASSWORD (SECURE)'}\n")
            f.write("-" * 100 + "\n")
            
            for user in users:
                short_hash = user.hashed_password[:15] + "..." if user.hashed_password else "None"
                job = user.job_title if user.job_title else "N/A"
                f.write(f"{user.id:<5} {user.email:<25} {user.role:<10} {job:<20} {short_hash}\n")
                
            f.write("-" * 100 + "\n")
            f.write(f"Total Users: {len(users)}\n")
            
        print("Data written to db_dump.txt")
        
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    show_data()
