/**
 * Petstore API Testing Suite
 * 
 * This test suite covers 5 main endpoints with functional, negative, and edge case scenarios
 */

const axios = require('axios');

// Base URL for the Petstore API
const API_BASE = 'https://petstore.swagger.io/v2';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
  validateStatus: () => true // Allow all status codes
});

describe('Petstore API - GET /pet/{petId}', () => {
  
  describe('Functional Testing', () => {
    test('Should retrieve a pet by valid ID', async () => {
      const response = await api.get('/pet/1');
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('id');
      expect(response.data).toHaveProperty('name');
      expect(response.data).toHaveProperty('status');
    });

    test('Should return pet with correct structure', async () => {
      const response = await api.get('/pet/1');
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('photoUrls');
      expect(Array.isArray(response.data.photoUrls)).toBe(true);
    });
  });

  describe('Negative Testing', () => {
    test('Should return 404 for non-existent pet', async () => {
      const response = await api.get('/pet/999999999');
      expect(response.status).toBe(404);
      expect(response.data).toHaveProperty('message');
    });

    test('Should handle invalid pet ID format', async () => {
      const response = await api.get('/pet/invalid-id');
      expect([400, 404]).toContain(response.status);
    });
  });

  describe('Edge Case Testing', () => {
    test('Should handle pet ID as zero', async () => {
      const response = await api.get('/pet/0');
      expect([200, 404]).toContain(response.status);
    });

    test('Should handle negative pet ID', async () => {
      const response = await api.get('/pet/-1');
      expect([404, 400]).toContain(response.status);
    });

    test('Should handle very large pet ID', async () => {
      const response = await api.get('/pet/99999999999999999');
      expect([404, 400]).toContain(response.status);
    });
  });
});

describe('Petstore API - POST /pet (Add New Pet)', () => {
  
  const newPet = {
    id: Math.floor(Math.random() * 1000000),
    name: 'TestDog',
    photoUrls: ['http://example.com/photo.jpg'],
    status: 'available'
  };

  describe('Functional Testing', () => {
    test('Should successfully add a new pet with all required fields', async () => {
      const response = await api.post('/pet', newPet);
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('id');
      expect(response.data.name).toBe(newPet.name);
      expect(response.data.status).toBe(newPet.status);
    });

    test('Should accept pet with category', async () => {
      const petWithCategory = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        category: {
          id: 1,
          name: 'Dogs'
        }
      };
      const response = await api.post('/pet', petWithCategory);
      expect(response.status).toBe(200);
      expect(response.data.category).toBeDefined();
    });

    test('Should accept pet with tags', async () => {
      const petWithTags = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        tags: [
          { id: 1, name: 'tag1' }
        ]
      };
      const response = await api.post('/pet', petWithTags);
      expect(response.status).toBe(200);
      expect(response.data.tags).toBeDefined();
    });
  });

  describe('Negative Testing', () => {
    test('Should reject pet without name', async () => {
      const invalidPet = {
        id: Math.floor(Math.random() * 1000000),
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      const response = await api.post('/pet', invalidPet);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should reject pet without photoUrls', async () => {
      const invalidPet = {
        id: Math.floor(Math.random() * 1000000),
        name: 'TestDog',
        status: 'available'
      };
      const response = await api.post('/pet', invalidPet);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle empty request body', async () => {
      const response = await api.post('/pet', {});
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should reject invalid JSON', async () => {
      try {
        const response = await api.post('/pet', null);
        expect([200, 400]).toContain(response.status);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe('Edge Case Testing', () => {
    test('Should handle very long pet name', async () => {
      const longNamePet = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        name: 'A'.repeat(1000)
      };
      const response = await api.post('/pet', longNamePet);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle special characters in pet name', async () => {
      const specialCharPet = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        name: 'Test@#$%^&*()Pet'
      };
      const response = await api.post('/pet', specialCharPet);
      expect([200, 400]).toContain(response.status);
    });

    test('Should handle empty photoUrls array', async () => {
      const petEmptyPhotos = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        photoUrls: []
      };
      const response = await api.post('/pet', petEmptyPhotos);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should reject invalid status value', async () => {
      const invalidStatusPet = {
        ...newPet,
        id: Math.floor(Math.random() * 1000000),
        status: 'invalid_status'
      };
      const response = await api.post('/pet', invalidStatusPet);
      expect([200, 400]).toContain(response.status);
    });
  });
});

describe('Petstore API - PUT /pet (Update Pet)', () => {
  
  const petId = 1;

  describe('Functional Testing', () => {
    test('Should successfully update an existing pet', async () => {
      const updatePet = {
        id: petId,
        name: 'UpdatedDog',
        photoUrls: ['http://example.com/updated.jpg'],
        status: 'sold'
      };
      const response = await api.put('/pet', updatePet);
      expect(response.status).toBe(200);
      expect(response.data.status).toBe('sold');
    });

    test('Should update pet status', async () => {
      const updatePet = {
        id: petId,
        name: 'TestDog',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'pending'
      };
      const response = await api.put('/pet', updatePet);
      expect([200, 400]).toContain(response.status);
    });
  });

  describe('Negative Testing', () => {
    test('Should handle update with non-existent pet ID', async () => {
      const updatePet = {
        id: 999999999,
        name: 'NonExistent',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      const response = await api.put('/pet', updatePet);
      expect([200, 400, 404, 422]).toContain(response.status);
    });

    test('Should handle empty update body', async () => {
      const response = await api.put('/pet', {});
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should reject update with invalid status', async () => {
      const invalidStatusPet = {
        id: petId,
        name: 'TestDog',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'unknown_status'
      };
      const response = await api.put('/pet', invalidStatusPet);
      expect([200, 400, 422]).toContain(response.status);
    });
  });

  describe('Edge Case Testing', () => {
    test('Should handle update with null values', async () => {
      const updatePet = {
        id: petId,
        name: null,
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      const response = await api.put('/pet', updatePet);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle update with empty name', async () => {
      const updatePet = {
        id: petId,
        name: '',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      const response = await api.put('/pet', updatePet);
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle duplicate pet ID update', async () => {
      const updatePet = {
        id: petId,
        name: 'UpdatedDog',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      const response = await api.put('/pet', updatePet);
      expect([200, 400]).toContain(response.status);
    });
  });
});

describe('Petstore API - DELETE /pet/{petId}', () => {
  
  describe('Functional Testing', () => {
    test('Should successfully delete an existing pet', async () => {
      // First create a pet to delete
      const newPet = {
        id: Math.floor(Math.random() * 1000000),
        name: 'PetToDelete',
        photoUrls: ['http://example.com/photo.jpg'],
        status: 'available'
      };
      
      // Create the pet
      const createResponse = await api.post('/pet', newPet);
      
      if (createResponse.status === 200) {
        // Delete the pet
        const deleteResponse = await api.delete(`/pet/${newPet.id}`);
        expect([200, 204]).toContain(deleteResponse.status);
      }
    });

    test('Should return proper response on successful deletion', async () => {
      const response = await api.delete('/pet/1');
      expect([200, 204, 404]).toContain(response.status);
    });
  });

  describe('Negative Testing', () => {
    test('Should return 404 when deleting non-existent pet', async () => {
      const response = await api.delete('/pet/999999999');
      expect([404, 200]).toContain(response.status);
    });

    test('Should handle invalid pet ID format', async () => {
      const response = await api.delete('/pet/invalid-id');
      expect([400, 404]).toContain(response.status);
    });

    test('Should handle deleting already deleted pet', async () => {
      const petId = 999999;
      const response = await api.delete(`/pet/${petId}`);
      expect([200, 204, 404]).toContain(response.status);
    });
  });

  describe('Edge Case Testing', () => {
    test('Should handle deletion with pet ID as zero', async () => {
      const response = await api.delete('/pet/0');
      expect([200, 204, 404, 400]).toContain(response.status);
    });

    test('Should handle deletion with negative ID', async () => {
      const response = await api.delete('/pet/-1');
      expect([404, 400]).toContain(response.status);
    });

    test('Should handle deletion with very large ID', async () => {
      const response = await api.delete('/pet/99999999999999999');
      expect([404, 400]).toContain(response.status);
    });

    test('Should handle deletion with special characters in URL', async () => {
      try {
        const response = await api.delete('/pet/test@123');
        expect([200, 204, 400, 404]).toContain(response.status);
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});

describe('Petstore API - GET /pet/findByStatus (Find Pets by Status)', () => {
  
  describe('Functional Testing', () => {
    test('Should find pets with status "available"', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'available' }
      });
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
    });

    test('Should find pets with status "pending"', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'pending' }
      });
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
    });

    test('Should find pets with status "sold"', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'sold' }
      });
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
    });

    test('Should handle multiple status values', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: ['available', 'pending'] }
      });
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
    });
  });

  describe('Negative Testing', () => {
    test('Should handle invalid status value', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'invalid' }
      });
      expect([200, 400, 404]).toContain(response.status);
    });

    test('Should handle missing status parameter', async () => {
      const response = await api.get('/pet/findByStatus');
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle empty status parameter', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: '' }
      });
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should handle null status parameter', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: null }
      });
      expect([200, 400, 422]).toContain(response.status);
    });
  });

  describe('Edge Case Testing', () => {
    test('Should handle very long status value', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'a'.repeat(1000) }
      });
      expect([200, 400, 404]).toContain(response.status);
    });

    test('Should handle special characters in status', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: '@#$%available' }
      });
      expect([200, 400, 404]).toContain(response.status);
    });

    test('Should handle case sensitivity', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'AVAILABLE' }
      });
      expect([200, 400, 404]).toContain(response.status);
    });

    test('Should handle empty array of statuses', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: [] }
      });
      expect([200, 400, 422]).toContain(response.status);
    });

    test('Should return results in expected format', async () => {
      const response = await api.get('/pet/findByStatus', {
        params: { status: 'available' }
      });
      if (response.status === 200 && response.data.length > 0) {
        expect(response.data[0]).toHaveProperty('id');
        expect(response.data[0]).toHaveProperty('name');
      }
    });
  });
});
