const API_BASE_URL = 'http://localhost:4000/api/v1';

export const api = {
  // Create a new reservation
  createReservation: async (reservationData) => {
    try {
      // Transform the data to match backend expectations
      const transformedData = {
        firstname: reservationData.firstName,
        lastname: reservationData.lastName,
        email: reservationData.email,
        phone: reservationData.phone,
        date: reservationData.date,
        time: reservationData.time
      };
      
      console.log('Sending reservation data:', transformedData);
      
      const response = await fetch(`${API_BASE_URL}/reservations/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(transformedData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create reservation');
      }
      
      const data = await response.json();
      console.log('Reservation created successfully:', data);
      return data;
    } catch (error) {
      console.error('Reservation error:', error);
      throw error;
    }
  },

  // Get all reservations
  getReservations: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/reservations/all`, {
        credentials: 'include',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch reservations');
      }
      
      const data = await response.json();
      console.log('Fetched reservations:', data);
      return data;
    } catch (error) {
      console.error('Fetch reservations error:', error);
      throw error;
    }
  }
};

export default api;