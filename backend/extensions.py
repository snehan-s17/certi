"""
extensions.py — Shared Flask extension instances.

Import from here to avoid circular imports between app.py, models, and routes.
"""
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS

db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()
