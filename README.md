# Petstore API Testing Suite

Simple automated test suite for the Swagger Petstore API using Jest and Axios.

## What's tested

- GET /pet/{petId}
- POST /pet (add new pet)
- PUT /pet (update pet)
- DELETE /pet/{petId}
- GET /pet/findByStatus

48 test cases covering functional, negative, and edge cases.

## Setup

```bash
npm install
npm test
```

## Tests included

### 1. GET /pet/{petId}
Retrieves a pet by ID - 7 tests (2 functional, 2 negative, 3 edge cases)

### 2. POST /pet
Adds a new pet - 11 tests (3 functional, 4 negative, 4 edge cases)

### 3. PUT /pet
Updates a pet - 8 tests (2 functional, 3 negative, 3 edge cases)

### 4. DELETE /pet/{petId}
Deletes a pet - 9 tests (2 functional, 3 negative, 4 edge cases)

### 5. GET /pet/findByStatus
Finds pets by status - 13 tests (4 functional, 4 negative, 5 edge cases)

## Test Summary

| Endpoint | Tests |
|----------|-------|
| GET /pet/{petId} | 7 |
| POST /pet | 11 |
| PUT /pet | 8 |
| DELETE /pet/{petId} | 9 |
| GET /pet/findByStatus | 13 |
| **Total** | **48** |

## Running Tests

`npm test` - Run all tests  
`npm run test:watch` - Run in watch mode  
`npm run test:coverage` - Generate coverage report

