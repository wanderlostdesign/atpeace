#!/bin/bash

echo "🏠 Setting up test funeral home account..."

# Wait for the application to be ready
echo "⏳ Waiting for application to be ready..."
sleep 10

# Try to create the test account via API
echo "📡 Creating test account via API..."
curl -X POST http://localhost:3000/api/setup-test-account \
  -H "Content-Type: application/json" \
  -w "\nHTTP Status: %{http_code}\n" \
  -s

echo ""
echo "🎉 Test account setup complete!"
echo ""
echo "📋 Test Account Details:"
echo "Funeral Home: AtPeace Funeral Home"
echo "Admin Email: admin@atpeace.com"
echo "Admin Password: admin123"
echo "Staff Email: staff@atpeace.com"
echo "Staff Password: staff123"
echo ""
echo "🌐 Access the application at: http://localhost:3000"
echo "🔐 Sign in with admin credentials to access the admin dashboard"
echo ""
echo "📄 You can also use the setup page at: http://localhost:3000/setup-test-account.html"

