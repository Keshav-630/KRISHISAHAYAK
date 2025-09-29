import http.server
import socketserver
import json
from urllib.parse import urlparse, parse_qs
import os

class KrishiSahayakHandler(http.server.SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()
    
    def do_GET(self):
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/api/health':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            response = {"status": "healthy", "message": "KRISHISAHAYAK Backend Running"}
            self.wfile.write(json.dumps(response).encode())
            
        elif parsed_path.path == '/api/experts':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            experts = [
                {
                    "id": 1,
                    "name": "Dr. Rajesh Kumar",
                    "specialization": "Soil Science",
                    "experience": "15 years",
                    "rating": 4.8,
                    "available": True
                },
                {
                    "id": 2,
                    "name": "Dr. Priya Singh", 
                    "specialization": "Plant Pathology",
                    "experience": "12 years",
                    "rating": 4.9,
                    "available": True
                }
            ]
            self.wfile.write(json.dumps(experts).encode())
            
        elif parsed_path.path == '/api/market/prices':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            prices = {
                "tomato": {"price": 45, "unit": "kg", "trend": "up"},
                "potato": {"price": 25, "unit": "kg", "trend": "stable"},
                "wheat": {"price": 2200, "unit": "quintal", "trend": "up"},
                "rice": {"price": 3200, "unit": "quintal", "trend": "stable"},
                "corn": {"price": 1800, "unit": "quintal", "trend": "down"}
            }
            self.wfile.write(json.dumps(prices).encode())

        elif parsed_path.path == '/api/market/products':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            products = [
                {
                    "id": 1,
                    "name": "Organic Tomatoes",
                    "category": "vegetables",
                    "price": 45,
                    "unit": "kg",
                    "seller": "Green Valley Farms",
                    "location": "Pune, Maharashtra",
                    "rating": 4.5,
                    "inStock": True,
                    "minOrder": 5
                },
                {
                    "id": 2,
                    "name": "Basmati Rice", 
                    "category": "grains",
                    "price": 3200,
                    "unit": "quintal", 
                    "seller": "Rice Masters",
                    "location": "Amritsar, Punjab",
                    "rating": 4.8,
                    "inStock": True,
                    "minOrder": 1
                },
                {
                    "id": 3,
                    "name": "Alphonso Mangoes",
                    "category": "fruits",
                    "price": 120,
                    "unit": "kg",
                    "seller": "Mango Paradise",
                    "location": "Ratnagiri, Maharashtra",
                    "rating": 4.9,
                    "inStock": False,
                    "minOrder": 10
                }
            ]
            self.wfile.write(json.dumps(products).encode())

        elif parsed_path.path == '/api/experts/list':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            experts = [
                {
                    "id": 1,
                    "name": "Dr. Rajesh Kumar",
                    "specialization": "soil",
                    "experience": "15 years",
                    "rating": 4.8,
                    "consultations": 1247,
                    "available": True,
                    "fee": 500
                },
                {
                    "id": 2, 
                    "name": "Dr. Priya Singh",
                    "specialization": "pest", 
                    "experience": "12 years",
                    "rating": 4.9,
                    "consultations": 892,
                    "available": True,
                    "fee": 600
                },
                {
                    "id": 3,
                    "name": "Dr. Amit Sharma",
                    "specialization": "crop",
                    "experience": "18 years", 
                    "rating": 4.7,
                    "consultations": 1563,
                    "available": False,
                    "fee": 700
                }
            ]
            self.wfile.write(json.dumps(experts).encode())

        elif parsed_path.path == '/api/machines/rental':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            machines = [
                {
                    "id": 1,
                    "name": "Mahindra 575 DI Tractor",
                    "category": "tractor", 
                    "price": 1500,
                    "unit": "day",
                    "available": True,
                    "minRental": 3
                },
                {
                    "id": 2,
                    "name": "Combine Harvester",
                    "category": "harvester",
                    "price": 8000, 
                    "unit": "day",
                    "available": True,
                    "minRental": 1
                },
                {
                    "id": 3,
                    "name": "Drip Irrigation System",
                    "category": "irrigation",
                    "price": 500,
                    "unit": "acre/day", 
                    "available": True,
                    "minRental": 5
                }
            ]
            self.wfile.write(json.dumps(machines).encode())

        elif parsed_path.path == '/api/video-guides':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            videos = [
                {
                    "id": 1,
                    "title": "Organic Farming Techniques for Beginners",
                    "category": "organic",
                    "duration": "15:30",
                    "instructor": "Dr. Rajesh Kumar",
                    "views": "15.2K",
                    "likes": "1.2K",
                    "level": "Beginner"
                },
                {
                    "id": 2,
                    "title": "Integrated Pest Management Strategies", 
                    "category": "pest",
                    "duration": "22:45",
                    "instructor": "Dr. Priya Singh",
                    "views": "28.7K", 
                    "likes": "2.1K",
                    "level": "Intermediate"
                }
            ]
            self.wfile.write(json.dumps(videos).encode())
            
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"error": "Endpoint not found"}).encode())
    
    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        
        try:
            data = json.loads(post_data.decode())
        except:
            data = {}
        
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/api/chat':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            user_message = data.get('message', '').lower()
            
            if any(word in user_message for word in ['pest', 'insect', 'bug']):
                response = "For pest control, I recommend using neem oil spray or introducing beneficial insects like ladybugs. You can also try companion planting with marigolds to deter pests naturally."
            elif any(word in user_message for word in ['water', 'irrigation']):
                response = "Most crops need about 1 inch of water per week. Water deeply but infrequently to encourage deep root growth. Early morning is the best time to water to reduce evaporation."
            elif any(word in user_message for word in ['fertilizer', 'nutrient']):
                response = "The best fertilizer depends on your soil type and crop. Organic options include compost, manure, and bone meal. For specific recommendations, consider getting a soil test."
            elif any(word in user_message for word in ['soil', 'ph']):
                response = "I recommend getting a soil test first. Most vegetables prefer pH between 6.0-7.0. You can book a soil test through KRISHISAHAYAK for detailed analysis and recommendations."
            else:
                response = "I'm here to help with your farming questions! You can ask me about pest control, irrigation, fertilizers, soil health, or crop management."
            
            self.wfile.write(json.dumps({"response": response, "session_id": "123"}).encode())
            
        elif parsed_path.path == '/api/disease-detection':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            # Mock disease detection response
            result = {
                "disease": "Tomato Blight",
                "confidence": 92.5,
                "description": "Early blight is a common fungal disease that affects tomatoes.",
                "treatment": [
                    "Remove infected leaves immediately",
                    "Apply copper-based fungicide", 
                    "Improve air circulation",
                    "Avoid overhead watering"
                ],
                "prevention": [
                    "Rotate crops annually",
                    "Use disease-resistant varieties",
                    "Keep foliage dry",
                    "Proper spacing between plants"
                ]
            }
            
            self.wfile.write(json.dumps(result).encode())

        elif parsed_path.path == '/api/crop-recommendation':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            # Mock crop recommendation
            recommendations = [
                {
                    "crop": "Tomato",
                    "suitability": "High",
                    "yield_potential": "Good", 
                    "market_demand": "High",
                    "tips": [
                        "Plant in well-drained soil",
                        "Ensure adequate sunlight",
                        "Regular watering needed"
                    ]
                },
                {
                    "crop": "Carrot",
                    "suitability": "Medium", 
                    "yield_potential": "Good",
                    "market_demand": "Medium",
                    "tips": [
                        "Loose soil required",
                        "Moderate watering",
                        "Harvest in 70-80 days"
                    ]
                }
            ]
            
            self.wfile.write(json.dumps(recommendations).encode())
            
        elif parsed_path.path == '/api/soil-testing/book':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            # Mock booking response
            booking_response = {
                "booking_id": "ST" + str(hash(str(data)))[-6:].upper(),
                "message": "Soil test booked successfully",
                "technician_contact": "+1-555-0123",
                "estimated_date": data.get('preferred_date', '2024-01-15')
            }
            
            self.wfile.write(json.dumps(booking_response).encode())

        elif parsed_path.path == '/api/machines/book':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            # Mock machine booking response
            booking_response = {
                "booking_id": "MR" + str(hash(str(data)))[-6:].upper(),
                "message": "Machine booking confirmed",
                "delivery_date": data.get('startDate', '2024-01-15'),
                "total_cost": 4500
            }
            
            self.wfile.write(json.dumps(booking_response).encode())

        elif parsed_path.path == '/api/experts/book':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            
            # Mock expert booking response
            booking_response = {
                "booking_id": "EX" + str(hash(str(data)))[-6:].upper(),
                "message": "Expert consultation booked",
                "consultation_date": data.get('date', '2024-01-15'),
                "consultation_time": data.get('time', '10:00'),
                "expert_fee": 500
            }
            
            self.wfile.write(json.dumps(booking_response).encode())
            
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"error": "Endpoint not found"}).encode())

if __name__ == '__main__':
    PORT = 8000
    with socketserver.TCPServer(("", PORT), KrishiSahayakHandler) as httpd:
        print(f"🌾 KRISHISAHAYAK Backend running on http://localhost:{PORT}")
        print("📡 Available endpoints:")
        print("  GET  /api/health")
        print("  GET  /api/experts") 
        print("  GET  /api/market/prices")
        print("  GET  /api/market/products")
        print("  GET  /api/experts/list")
        print("  GET  /api/machines/rental")
        print("  GET  /api/video-guides")
        print("  POST /api/chat")
        print("  POST /api/disease-detection")
        print("  POST /api/crop-recommendation")
        print("  POST /api/soil-testing/book")
        print("  POST /api/machines/book")
        print("  POST /api/experts/book")
        print("\nPress Ctrl+C to stop the server")
        httpd.serve_forever()
