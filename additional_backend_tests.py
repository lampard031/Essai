#!/usr/bin/env python3
"""
Additional Backend API Tests for Casino TRIPLE 7
Edge cases and comprehensive validation testing
"""

import requests
import json
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://lucky-sevens-1.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

print(f"Running additional tests on: {API_BASE_URL}")

def test_contact_edge_cases():
    """Test contact API edge cases"""
    print("\n🧪 Testing Contact API Edge Cases...")
    
    # Test with very long message
    long_message_contact = {
        "name": "Test User",
        "email": "test@example.com",
        "message": "A" * 2000  # Very long message
    }
    
    response = requests.post(f"{API_BASE_URL}/contact", json=long_message_contact)
    print(f"Long message test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with special characters
    special_chars_contact = {
        "name": "François Côté-Dubé",
        "email": "francois.cote@québec.ca",
        "phone": "+1 (514) 555-0123",
        "service": "Tournoi de Poker - Édition Spéciale",
        "message": "Bonjour! Je souhaite participer au tournoi. Merci beaucoup! 🎰🃏"
    }
    
    response = requests.post(f"{API_BASE_URL}/contact", json=special_chars_contact)
    print(f"Special characters test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with minimal required fields only
    minimal_contact = {
        "name": "Min User",
        "email": "min@test.com",
        "message": "Hi"
    }
    
    response = requests.post(f"{API_BASE_URL}/contact", json=minimal_contact)
    print(f"Minimal fields test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")

def test_winners_edge_cases():
    """Test winners API edge cases"""
    print("\n🧪 Testing Winners API Edge Cases...")
    
    # Test with very large amount
    large_amount_winner = {
        "name": "Big Winner",
        "amount": 999999.99,
        "game": "Progressive Jackpot",
        "date": datetime.now().isoformat()
    }
    
    response = requests.post(f"{API_BASE_URL}/winners", json=large_amount_winner)
    print(f"Large amount test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with past date
    past_date_winner = {
        "name": "Historical Winner",
        "amount": 5000.00,
        "game": "Roulette",
        "date": (datetime.now() - timedelta(days=365)).isoformat()
    }
    
    response = requests.post(f"{API_BASE_URL}/winners", json=past_date_winner)
    print(f"Past date test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with negative amount (should this be allowed?)
    negative_amount_winner = {
        "name": "Negative Test",
        "amount": -100.00,
        "game": "Test Game",
        "date": datetime.now().isoformat()
    }
    
    response = requests.post(f"{API_BASE_URL}/winners", json=negative_amount_winner)
    print(f"Negative amount test: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code}) - Note: Should negative amounts be allowed?")

def test_reservations_edge_cases():
    """Test reservations API edge cases"""
    print("\n🧪 Testing Reservations API Edge Cases...")
    
    # Test with future date
    future_reservation = {
        "name": "Future Guest",
        "email": "future@test.com",
        "phone": "514-555-0199",
        "service": "VIP Room",
        "partySize": 1,
        "preferredDate": (datetime.now() + timedelta(days=30)).isoformat(),
        "preferredTime": "20:00"
    }
    
    response = requests.post(f"{API_BASE_URL}/reservations", json=future_reservation)
    print(f"Future date reservation: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with large party size
    large_party_reservation = {
        "name": "Corporate Event",
        "email": "corporate@company.com",
        "phone": "514-555-0199",
        "service": "Private Event",
        "partySize": 50
    }
    
    response = requests.post(f"{API_BASE_URL}/reservations", json=large_party_reservation)
    print(f"Large party size: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")
    
    # Test with international phone format
    intl_phone_reservation = {
        "name": "International Guest",
        "email": "intl@test.com",
        "phone": "+33 1 42 86 83 26",
        "service": "Gaming Tables"
    }
    
    response = requests.post(f"{API_BASE_URL}/reservations", json=intl_phone_reservation)
    print(f"International phone: {'✅' if response.status_code == 200 else '❌'} (Status: {response.status_code})")

def test_api_response_formats():
    """Test API response formats and structure"""
    print("\n🧪 Testing API Response Formats...")
    
    # Test contact response structure
    contact_data = {
        "name": "Format Test",
        "email": "format@test.com",
        "message": "Testing response format"
    }
    
    response = requests.post(f"{API_BASE_URL}/contact", json=contact_data)
    if response.status_code == 200:
        data = response.json()
        has_success = 'success' in data
        has_message = 'message' in data
        has_id = 'id' in data
        print(f"Contact response format: {'✅' if has_success and has_message and has_id else '❌'}")
        print(f"  - Has success field: {has_success}")
        print(f"  - Has message field: {has_message}")
        print(f"  - Has id field: {has_id}")
    
    # Test winners list response structure
    response = requests.get(f"{API_BASE_URL}/winners")
    if response.status_code == 200:
        data = response.json()
        has_winners = 'winners' in data
        is_list = isinstance(data.get('winners'), list)
        print(f"Winners response format: {'✅' if has_winners and is_list else '❌'}")
        print(f"  - Has winners field: {has_winners}")
        print(f"  - Winners is list: {is_list}")
    
    # Test reservations list response structure
    response = requests.get(f"{API_BASE_URL}/reservations")
    if response.status_code == 200:
        data = response.json()
        has_reservations = 'reservations' in data
        is_list = isinstance(data.get('reservations'), list)
        print(f"Reservations response format: {'✅' if has_reservations and is_list else '❌'}")
        print(f"  - Has reservations field: {has_reservations}")
        print(f"  - Reservations is list: {is_list}")

def test_cors_and_options():
    """Test CORS and OPTIONS requests"""
    print("\n🧪 Testing CORS and OPTIONS...")
    
    # Test OPTIONS request
    response = requests.options(f"{API_BASE_URL}/contact")
    print(f"OPTIONS request: {'✅' if response.status_code in [200, 204] else '❌'} (Status: {response.status_code})")
    
    # Check CORS headers
    headers = response.headers
    has_cors_origin = 'Access-Control-Allow-Origin' in headers
    has_cors_methods = 'Access-Control-Allow-Methods' in headers
    print(f"CORS headers present: {'✅' if has_cors_origin else '❌'}")
    print(f"  - Allow-Origin: {has_cors_origin}")
    print(f"  - Allow-Methods: {has_cors_methods}")

if __name__ == "__main__":
    print("🚀 Running Additional Backend API Tests")
    print("=" * 60)
    
    test_contact_edge_cases()
    test_winners_edge_cases()
    test_reservations_edge_cases()
    test_api_response_formats()
    test_cors_and_options()
    
    print("\n" + "=" * 60)
    print("✅ Additional testing completed!")