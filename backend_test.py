#!/usr/bin/env python3
"""
Backend API Testing Suite for Casino TRIPLE 7
Tests all backend endpoints for functionality, validation, and error handling
"""

import requests
import json
from datetime import datetime, timedelta
import uuid
import time
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://lucky-sevens-1.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

print(f"Testing backend at: {API_BASE_URL}")

class CasinoAPITester:
    def __init__(self):
        self.api_url = API_BASE_URL
        self.test_results = {
            'contact_messages': {'passed': 0, 'failed': 0, 'errors': []},
            'winners': {'passed': 0, 'failed': 0, 'errors': []},
            'reservations': {'passed': 0, 'failed': 0, 'errors': []},
            'models': {'passed': 0, 'failed': 0, 'errors': []}
        }
        
    def log_result(self, category, test_name, success, error_msg=None):
        """Log test results"""
        if success:
            self.test_results[category]['passed'] += 1
            print(f"✅ {test_name}")
        else:
            self.test_results[category]['failed'] += 1
            self.test_results[category]['errors'].append(f"{test_name}: {error_msg}")
            print(f"❌ {test_name}: {error_msg}")
    
    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Casino TRIPLE 7" in data["message"]:
                    print("✅ API Root endpoint working")
                    return True
                else:
                    print(f"❌ API Root unexpected response: {data}")
                    return False
            else:
                print(f"❌ API Root failed with status {response.status_code}")
                return False
        except Exception as e:
            print(f"❌ API Root connection error: {str(e)}")
            return False

    def test_contact_messages(self):
        """Test contact messages endpoints"""
        print("\n🧪 Testing Contact Messages API...")
        
        # Test 1: Valid contact message submission
        valid_contact = {
            "name": "Jean Tremblay",
            "email": "jean.tremblay@example.com",
            "phone": "514-555-0123",
            "service": "Poker Tournament",
            "message": "Je souhaite participer au prochain tournoi de poker."
        }
        
        try:
            response = requests.post(f"{self.api_url}/contact", json=valid_contact)
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'id' in data:
                    self.log_result('contact_messages', 'Valid contact submission', True)
                else:
                    self.log_result('contact_messages', 'Valid contact submission', False, f"Invalid response format: {data}")
            else:
                self.log_result('contact_messages', 'Valid contact submission', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('contact_messages', 'Valid contact submission', False, str(e))
        
        # Test 2: Invalid email format
        invalid_email_contact = {
            "name": "Marie Dubois",
            "email": "invalid-email",
            "message": "Test message"
        }
        
        try:
            response = requests.post(f"{self.api_url}/contact", json=invalid_email_contact)
            if response.status_code == 422:  # Validation error expected
                self.log_result('contact_messages', 'Invalid email validation', True)
            else:
                self.log_result('contact_messages', 'Invalid email validation', False, f"Expected 422, got {response.status_code}")
        except Exception as e:
            self.log_result('contact_messages', 'Invalid email validation', False, str(e))
        
        # Test 3: Missing required fields
        incomplete_contact = {
            "name": "Pierre Laval"
            # Missing email and message
        }
        
        try:
            response = requests.post(f"{self.api_url}/contact", json=incomplete_contact)
            if response.status_code == 422:  # Validation error expected
                self.log_result('contact_messages', 'Missing required fields validation', True)
            else:
                self.log_result('contact_messages', 'Missing required fields validation', False, f"Expected 422, got {response.status_code}")
        except Exception as e:
            self.log_result('contact_messages', 'Missing required fields validation', False, str(e))
        
        # Test 4: Get contact messages
        try:
            response = requests.get(f"{self.api_url}/contact")
            if response.status_code == 200:
                data = response.json()
                if 'messages' in data and isinstance(data['messages'], list):
                    self.log_result('contact_messages', 'Get contact messages', True)
                else:
                    self.log_result('contact_messages', 'Get contact messages', False, f"Invalid response format: {data}")
            else:
                self.log_result('contact_messages', 'Get contact messages', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('contact_messages', 'Get contact messages', False, str(e))

    def test_winners_management(self):
        """Test winners management endpoints"""
        print("\n🧪 Testing Winners Management API...")
        
        # Test 1: Get winners
        try:
            response = requests.get(f"{self.api_url}/winners")
            if response.status_code == 200:
                data = response.json()
                if 'winners' in data and isinstance(data['winners'], list):
                    self.log_result('winners', 'Get winners', True)
                else:
                    self.log_result('winners', 'Get winners', False, f"Invalid response format: {data}")
            else:
                self.log_result('winners', 'Get winners', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('winners', 'Get winners', False, str(e))
        
        # Test 2: Create valid winner
        valid_winner = {
            "name": "Sophie Gagnon",
            "amount": 15000.50,
            "game": "Blackjack",
            "date": datetime.now().isoformat(),
            "photo": "https://example.com/photo.jpg"
        }
        
        try:
            response = requests.post(f"{self.api_url}/winners", json=valid_winner)
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'winner' in data:
                    self.log_result('winners', 'Create valid winner', True)
                else:
                    self.log_result('winners', 'Create valid winner', False, f"Invalid response format: {data}")
            else:
                self.log_result('winners', 'Create valid winner', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('winners', 'Create valid winner', False, str(e))
        
        # Test 3: Create winner with missing required fields
        invalid_winner = {
            "name": "Test Winner"
            # Missing amount, game, date
        }
        
        try:
            response = requests.post(f"{self.api_url}/winners", json=invalid_winner)
            if response.status_code == 422:  # Validation error expected
                self.log_result('winners', 'Invalid winner validation', True)
            else:
                self.log_result('winners', 'Invalid winner validation', False, f"Expected 422, got {response.status_code}")
        except Exception as e:
            self.log_result('winners', 'Invalid winner validation', False, str(e))

    def test_reservations(self):
        """Test reservations endpoints"""
        print("\n🧪 Testing Reservations API...")
        
        # Test 1: Create valid reservation
        valid_reservation = {
            "name": "Claude Morin",
            "email": "claude.morin@example.com",
            "phone": "418-555-0199",
            "service": "Private Gaming Room",
            "partySize": 6,
            "preferredDate": (datetime.now() + timedelta(days=7)).isoformat(),
            "preferredTime": "19:00",
            "message": "Réservation pour anniversaire"
        }
        
        try:
            response = requests.post(f"{self.api_url}/reservations", json=valid_reservation)
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'reservation' in data:
                    self.log_result('reservations', 'Create valid reservation', True)
                else:
                    self.log_result('reservations', 'Create valid reservation', False, f"Invalid response format: {data}")
            else:
                self.log_result('reservations', 'Create valid reservation', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('reservations', 'Create valid reservation', False, str(e))
        
        # Test 2: Create reservation with invalid email
        invalid_email_reservation = {
            "name": "Test User",
            "email": "invalid-email-format",
            "phone": "514-555-0123",
            "service": "Poker"
        }
        
        try:
            response = requests.post(f"{self.api_url}/reservations", json=invalid_email_reservation)
            if response.status_code == 422:  # Validation error expected
                self.log_result('reservations', 'Invalid reservation email validation', True)
            else:
                self.log_result('reservations', 'Invalid reservation email validation', False, f"Expected 422, got {response.status_code}")
        except Exception as e:
            self.log_result('reservations', 'Invalid reservation email validation', False, str(e))
        
        # Test 3: Get reservations
        try:
            response = requests.get(f"{self.api_url}/reservations")
            if response.status_code == 200:
                data = response.json()
                if 'reservations' in data and isinstance(data['reservations'], list):
                    self.log_result('reservations', 'Get reservations', True)
                else:
                    self.log_result('reservations', 'Get reservations', False, f"Invalid response format: {data}")
            else:
                self.log_result('reservations', 'Get reservations', False, f"Status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result('reservations', 'Get reservations', False, str(e))

    def test_data_persistence(self):
        """Test data persistence and MongoDB models"""
        print("\n🧪 Testing Data Persistence and Models...")
        
        # Test creating and retrieving data to verify persistence
        test_contact = {
            "name": "Test Persistence User",
            "email": "persistence@test.com",
            "message": "Testing data persistence"
        }
        
        try:
            # Create contact
            create_response = requests.post(f"{self.api_url}/contact", json=test_contact)
            if create_response.status_code == 200:
                create_data = create_response.json()
                contact_id = create_data.get('id')
                
                # Wait a moment then retrieve
                time.sleep(1)
                get_response = requests.get(f"{self.api_url}/contact")
                
                if get_response.status_code == 200:
                    get_data = get_response.json()
                    messages = get_data.get('messages', [])
                    
                    # Check if our test message exists
                    found = any(msg.get('id') == contact_id for msg in messages)
                    if found:
                        self.log_result('models', 'Data persistence verification', True)
                    else:
                        self.log_result('models', 'Data persistence verification', False, "Created contact not found in retrieval")
                else:
                    self.log_result('models', 'Data persistence verification', False, f"Failed to retrieve data: {get_response.status_code}")
            else:
                self.log_result('models', 'Data persistence verification', False, f"Failed to create test data: {create_response.status_code}")
        except Exception as e:
            self.log_result('models', 'Data persistence verification', False, str(e))
        
        # Test UUID generation
        try:
            response1 = requests.post(f"{self.api_url}/contact", json={
                "name": "UUID Test 1",
                "email": "uuid1@test.com",
                "message": "Testing UUID generation"
            })
            response2 = requests.post(f"{self.api_url}/contact", json={
                "name": "UUID Test 2", 
                "email": "uuid2@test.com",
                "message": "Testing UUID generation"
            })
            
            if response1.status_code == 200 and response2.status_code == 200:
                id1 = response1.json().get('id')
                id2 = response2.json().get('id')
                
                if id1 and id2 and id1 != id2:
                    self.log_result('models', 'UUID uniqueness', True)
                else:
                    self.log_result('models', 'UUID uniqueness', False, f"IDs not unique: {id1} vs {id2}")
            else:
                self.log_result('models', 'UUID uniqueness', False, "Failed to create test records")
        except Exception as e:
            self.log_result('models', 'UUID uniqueness', False, str(e))

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Casino TRIPLE 7 Backend API Tests")
        print("=" * 60)
        
        # Test API connectivity first
        if not self.test_api_root():
            print("\n❌ API connectivity failed. Stopping tests.")
            return False
        
        # Run all test suites
        self.test_contact_messages()
        self.test_winners_management()
        self.test_reservations()
        self.test_data_persistence()
        
        # Print summary
        self.print_summary()
        
        return self.get_overall_success()
    
    def print_summary(self):
        """Print test results summary"""
        print("\n" + "=" * 60)
        print("📊 TEST RESULTS SUMMARY")
        print("=" * 60)
        
        total_passed = 0
        total_failed = 0
        
        for category, results in self.test_results.items():
            passed = results['passed']
            failed = results['failed']
            total_passed += passed
            total_failed += failed
            
            status = "✅" if failed == 0 else "❌"
            print(f"{status} {category.replace('_', ' ').title()}: {passed} passed, {failed} failed")
            
            if results['errors']:
                for error in results['errors']:
                    print(f"   • {error}")
        
        print("-" * 60)
        print(f"TOTAL: {total_passed} passed, {total_failed} failed")
        
        if total_failed == 0:
            print("🎉 All tests passed!")
        else:
            print(f"⚠️  {total_failed} tests failed")
    
    def get_overall_success(self):
        """Check if all tests passed"""
        return all(results['failed'] == 0 for results in self.test_results.values())

if __name__ == "__main__":
    tester = CasinoAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("\n✅ Backend API testing completed successfully!")
        exit(0)
    else:
        print("\n❌ Backend API testing completed with failures!")
        exit(1)