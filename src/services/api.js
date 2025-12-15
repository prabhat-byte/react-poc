// ⚠️ IMPORTANT: Replace these URLs with your actual mocki.io URLs
const LOGIN_API_URL = 'https://mocki.io/v1/c0c0f024-3943-4bc9-9ae7-e2687a560308';
const POC_API_URL = 'https://mocki.io/v1/4d8bee45-c849-45a7-b65c-473cb8eb4edf';

// Simulate delay (optional, for better UX)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Login API Call
export const loginAPI = async (username, password) => {
  try {
    await delay(1000); // Optional: simulate network delay
    
    const response = await fetch(LOGIN_API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error('Login API failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Login API Error:', error);
    throw error;
  }
};

// Get POC List API Call
export const getPOCListAPI = async () => {
  try {
    await delay(800);
    
    const response = await fetch(POC_API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error('POC API failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('POC API Error:', error);
    throw error;
  }
};

// Submit Employee Details (using jsonplaceholder for POST)
export const submitEmployeeAPI = async (formData) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error('Submit API failed');
    }

    const data = await response.json();
    return { success: true, ...data };
  } catch (error) {
    console.error('Submit API Error:', error);
    throw error;
  }
};