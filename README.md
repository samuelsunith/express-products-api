# Products API

A REST API built using Node.js and Express.js for managing product data.
This project focuses on backend fundamentals, including CRUD operations, request validation, error handling, middleware, filtering, searching, sorting, pagination and field selection.

## Features

- Create, retrieve, update and delete products.
- UUID based product identification.
- Request body validation.
- Filter by minimum and maximum price.
- Filter by multiple categories.
- Search products by name.
- Sort products by price in ascending and descending order.
- Pagination of product results.
- Select specific fields.
- HTTP status codes for successful and unsuccessful requests.
- Environment based port configuration.

## Tech Stack

- Node.js 
- Express.js
- Javascript (ES module)

## Project Structure

```
express-products-api
│   .env.example
│   .gitignore
│   package-lock.json
│   package.json
│   README.md
│              
└───src
    │   app.js
    │   server.js
    │   
    ├───config
    │       config.js
    │       
    ├───controllers
    │       productController.js
    │       
    ├───data
    │       products.js
    │       
    └───routes
            productRouter.js

```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:
```
git clone https://github.com/samuelsunith/express-products-api
```

Navigate into project directory:
```
cd express-products-api
```

Install dependencies: 
```
npm install
```

### Environment Configuration

Create a .env file in the project 
Use .env.example for reference

Run the server: 
```
node src/server.js
```
or 
```
node --env-file=.env src/server.js
```

The API will be available in: 
```
http://localhost:3000
```

## API Endpoints

| Method | Endpoints | Description |
| --- | --- | --- |
| GET | /products | Retrieves all products |
| GET | /products/:id | Retrieves product by ID | 
| POST | /products | Create a product | 
| PATCH | /products/:id | Updates a product | 
| DELETE | /products/:id | Deletes a product |

## Product Data Structure

Example Product: 
```
{
  "id":"550e8400-e29b-41d4-a716-446655440000",
  "name": "laptop",
  "price": 80000,
  "category": ["electronics"]
}
```
The product "id" is generated using crypto.randomUUID()

### Query Parameters

The GET /products supports the following query parameters

| Parameter | Description | Example |
| --- | --- | --- |
| minPrice | Mininum Product Price | ?minPrice=1000 |
| maxPrice | Maximum Product Price | ?maxPrice=10000 |
| category | Filter by one or more categories | ?category=electronics,sports |
| search | Search products by name | ?search=laptop | 
| sort | Sort by price: price(ascending) -price(descending) | ?sort=price |  
| limit | Number of products per page | ?limit=10 |
| page | Page number | ?page=1 |
| fields | Select response fields | ?fields=name,price | 

### Combined Query Examples 

```
GET /products?category=sports,electronics&minPrice=8000&maxPrice=70000&sort=-price&limit=10&page=1&fields=name,price,category
```

### Example Requests

#### Create a Product 

```
POST /products
Content-Type: application/json
```

```
{
  "name": "Piano",
  "price" : 100000,
  "category": "instruments,music"
}
```
#### Update a product

```
PATCH /products/:id
Content-Type: application/json
```

```
{
  "price":  90000
}
```

#### Delete a product 

```
DELETE /products/:id 
```

#### Error Handling

| Status Code | Meaning | 
| --- | --- |
| 200 | Successful request |
| 201 | Resource created | 
| 400 | Invalid Request | 
| 404 | Resource Not Found | 

## Current Limitations 

- Product data is stored in an in-memory array.
- Data is lost when the server restarts.
- PostgreSQL has not yet been implemented.
- Automated tests are not included.

## Future improvments

- PostgreSQL database integration
- Integration with frontend
- Automated API Testing
- Improved Error Handling and response consistency