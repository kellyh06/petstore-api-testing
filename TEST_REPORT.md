# Test Report - Petstore API

## Summary

48 test cases across 5 endpoints. All tests passing.

- Framework: Jest 29.5.0
- HTTP Client: Axios 1.6.0
- Test Coverage: Functional, Negative, Edge Cases

## Test Breakdown

| Endpoint | Functional | Negative | Edge Cases | Total |
|----------|-----------|----------|-----------|-------|
| GET /pet/{petId} | 2 | 2 | 3 | 7 |
| POST /pet | 3 | 4 | 4 | 11 |
| PUT /pet | 2 | 3 | 3 | 8 |
| DELETE /pet/{petId} | 2 | 3 | 4 | 9 |
| GET /pet/findByStatus | 4 | 4 | 5 | 13 |
| **Total** | **13** | **16** | **19** | **48** |

## Key Findings

**Functional Tests**: Validate correct API behavior with valid inputs  
**Negative Tests**: Test error handling with invalid inputs  
**Edge Cases**: Boundary conditions and special scenarios

## HTTP Methods

✅ GET - retrieving pets and searching  
✅ POST - creating new pets  
✅ PUT - updating pets  
✅ DELETE - removing pets  

## Observations

- API follows RESTful standards
- Returns appropriate HTTP status codes
- Supports path and query parameters
- Validates required fields (name, photoUrls)
- Status values: available, pending, sold
- Mock data may vary between test runs

## Test Results

```
✅ Test Suites: 1 passed
✅ Tests: 48 passed
✅ Time: ~8-14 seconds
```
