"""
migrate.py — Drop and recreate all database tables with the latest schema.

Run once whenever model definitions change:
    venv\\Scripts\\python migrate.py

WARNING: This deletes ALL existing data. For production use Flask-Migrate instead.
"""
import os, sys

# Ensure project root is on the path
sys.path.insert(0, os.path.dirname(__file__))

from app import create_app
from extensions import db
from models.user_model import User
from models.certificate_model import Certificate
from models.history_model import VerificationHistory

app = create_app()

with app.app_context():
    print("Dropping all tables...")
    db.drop_all()
    print("Creating all tables with latest schema...")
    db.create_all()
    print("Migration complete.")
    print("Tables: users, certificates, verification_history")
