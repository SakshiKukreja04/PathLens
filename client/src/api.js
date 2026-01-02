import { getToken } from './auth';
import axios from 'axios';

export async function submitEducationState(input) {
  const token = getToken();
  try {
    const res = await axios.post('http://localhost:5000/api/education-state', input, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      withCredentials: false,
    });
    return res.data;
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      throw new Error(err.response.data.error);
    }
    throw new Error('Failed to submit education state');
  }
}
