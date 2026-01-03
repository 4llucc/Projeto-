#!/usr/bin/env python3
"""
Discord Bot Backend API Testing Suite
Tests all API endpoints for the Discord bot management system
"""

import requests
import json
import sys
from datetime import datetime
import uuid

class DiscordBotAPITester:
    def __init__(self, base_url="https://music-mod-bot.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_guild_id = "123456789012345678"  # Mock guild ID for testing
        
    def log_test(self, test_name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name}: PASSED {details}")
        else:
            print(f"❌ {test_name}: FAILED {details}")
        return success

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200
            data = response.json() if success else {}
            details = f"Status: {response.status_code}, Response: {data}"
            return self.log_test("API Root", success, details)
        except Exception as e:
            return self.log_test("API Root", False, f"Error: {str(e)}")

    def test_bot_status(self):
        """Test bot status endpoint"""
        try:
            response = requests.get(f"{self.api_url}/bot/status", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                expected_fields = ['status', 'guilds', 'users']
                has_fields = all(field in data for field in expected_fields)
                success = has_fields
                details = f"Status: {response.status_code}, Data: {data}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Bot Status", success, details)
        except Exception as e:
            return self.log_test("Bot Status", False, f"Error: {str(e)}")

    def test_guilds_list(self):
        """Test guilds list endpoint"""
        try:
            response = requests.get(f"{self.api_url}/guilds", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Status: {response.status_code}, Guilds count: {len(data)}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Guilds List", success, details)
        except Exception as e:
            return self.log_test("Guilds List", False, f"Error: {str(e)}")

    def test_music_queue_get(self):
        """Test get music queue endpoint"""
        try:
            response = requests.get(f"{self.api_url}/music/queue/{self.test_guild_id}", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Status: {response.status_code}, Queue items: {len(data)}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Music Queue Get", success, details)
        except Exception as e:
            return self.log_test("Music Queue Get", False, f"Error: {str(e)}")

    def test_music_queue_add(self):
        """Test add to music queue endpoint"""
        try:
            params = {
                'query': 'Test Song',
                'guild_id': self.test_guild_id,
                'requester': 'TestUser'
            }
            response = requests.post(f"{self.api_url}/music/queue", params=params, timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = 'message' in data and 'id' in data
                details = f"Status: {response.status_code}, Response: {data}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Music Queue Add", success, details)
        except Exception as e:
            return self.log_test("Music Queue Add", False, f"Error: {str(e)}")

    def test_roles_endpoint(self):
        """Test roles endpoint (should return empty when bot offline)"""
        try:
            response = requests.get(f"{self.api_url}/roles/{self.test_guild_id}", timeout=10)
            # Should return empty list when bot is offline
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Status: {response.status_code}, Roles count: {len(data)}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Roles Endpoint", success, details)
        except Exception as e:
            return self.log_test("Roles Endpoint", False, f"Error: {str(e)}")

    def test_voice_channels_endpoint(self):
        """Test voice channels endpoint"""
        try:
            response = requests.get(f"{self.api_url}/voice/{self.test_guild_id}", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Status: {response.status_code}, Channels count: {len(data)}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Voice Channels", success, details)
        except Exception as e:
            return self.log_test("Voice Channels", False, f"Error: {str(e)}")

    def test_verification_get(self):
        """Test get verification config endpoint"""
        try:
            response = requests.get(f"{self.api_url}/verification/{self.test_guild_id}", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                expected_fields = ['guild_id', 'enabled', 'verified_role_name']
                has_fields = all(field in data for field in expected_fields)
                success = has_fields
                details = f"Status: {response.status_code}, Config: {data}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Verification Get", success, details)
        except Exception as e:
            return self.log_test("Verification Get", False, f"Error: {str(e)}")

    def test_verification_post(self):
        """Test update verification config endpoint"""
        try:
            config_data = {
                'guild_id': self.test_guild_id,
                'enabled': True,
                'verified_role_name': 'Verificado'
            }
            response = requests.post(f"{self.api_url}/verification", json=config_data, timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = 'message' in data
                details = f"Status: {response.status_code}, Response: {data}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Verification Post", success, details)
        except Exception as e:
            return self.log_test("Verification Post", False, f"Error: {str(e)}")

    def test_logs_get(self):
        """Test get logs endpoint"""
        try:
            response = requests.get(f"{self.api_url}/logs/{self.test_guild_id}", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Status: {response.status_code}, Logs count: {len(data)}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Logs Get", success, details)
        except Exception as e:
            return self.log_test("Logs Get", False, f"Error: {str(e)}")

    def test_logs_post(self):
        """Test create log endpoint"""
        try:
            log_data = {
                'guild_id': self.test_guild_id,
                'action': 'Test Action',
                'user': 'TestUser',
                'details': 'Test log entry from API test'
            }
            response = requests.post(f"{self.api_url}/logs", json=log_data, timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = 'message' in data and 'id' in data
                details = f"Status: {response.status_code}, Response: {data}"
            else:
                details = f"Status: {response.status_code}"
            return self.log_test("Logs Post", success, details)
        except Exception as e:
            return self.log_test("Logs Post", False, f"Error: {str(e)}")

    def run_all_tests(self):
        """Run all API tests"""
        print(f"🚀 Starting Discord Bot API Tests")
        print(f"📡 Testing API at: {self.api_url}")
        print(f"⏰ Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print("=" * 60)
        
        # Test all endpoints
        tests = [
            self.test_api_root,
            self.test_bot_status,
            self.test_guilds_list,
            self.test_music_queue_get,
            self.test_music_queue_add,
            self.test_roles_endpoint,
            self.test_voice_channels_endpoint,
            self.test_verification_get,
            self.test_verification_post,
            self.test_logs_get,
            self.test_logs_post
        ]
        
        for test in tests:
            test()
            
        print("=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if success_rate >= 80:
            print("🎉 Backend API tests mostly successful!")
            return True
        else:
            print("⚠️  Backend API has significant issues")
            return False

def main():
    """Main test execution"""
    tester = DiscordBotAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())