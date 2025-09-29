# Add these new routes to the existing do_GET and do_POST methods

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
            "available": True
        },
        {
            "id": 2,
            "name": "Combine Harvester",
            "category": "harvester",
            "price": 8000, 
            "available": True
        }
    ]
    self.wfile.write(json.dumps(machines).encode())
