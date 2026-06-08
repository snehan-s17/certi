import os
import sys

# Fix the import path by adding the backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))

from routes.chat_routes import (
    find_best_section,
    sections_db,
    raw_titles_db
)

def run_test(query, expected_section):
    matched = find_best_section(query, sections_db)
    raw_match = raw_titles_db.get(matched) if matched else None

    if raw_match == expected_section:
        print(f"[PASS] Query: {query!r} -> Matched: {raw_match!r}")
        return True
    else:
        print(f"[FAIL] Query: {query!r} -> Expected: {expected_section!r}, Got: {raw_match!r}")
        # Print content preview for debugging
        if matched:
            print(f"       Content preview: {sections_db[matched][:80]}...")
        return False

tests = [
    ("frontend libraries", "Libraries Used"),
    ("backend libraries", "Libraries Used"),
    ("objectives", "Objectives"),
    ("domain", "Domain"),
    ("why this project is important", "Why This Project Is Important"),
    ("future scope", "Scope"),
    ("architecture", "Architecture"),
    ("problem statement", "Problem Statement"),
    ("ai models", "AI Models"),
    ("project motivation", "Project Motivation"),
    ("real world use cases", "Real World Use Cases"),
]

print(f"Parsed sections: {list(raw_titles_db.values())}")
print(f"Total sections: {len(sections_db)}")
print("-" * 60)
print("Running retrieval tests...")

passed = 0
failed = 0
for query, expected in tests:
    if run_test(query, expected):
        passed += 1
    else:
        failed += 1

print("-" * 60)
print(f"Results: {passed} passed, {failed} failed.")
if failed > 0:
    sys.exit(1)
sys.exit(0)
