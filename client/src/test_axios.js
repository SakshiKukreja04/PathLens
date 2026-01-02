import axios from 'axios';

async function testEducationState() {
  try {
    const res = await axios.post('http://localhost:5000/api/education-state', {
      last_qualification: '12th',
      board: 'CBSE',
      stream: 'Science',
      subjects: ['Physics', 'Chemistry', 'Maths'],
      current_status: 'continuing',
      gap_years: 0,
      age: 18
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6ImEzOGVhNmEwNDA4YjBjYzVkYTE4OWRmYzg4ODgyZDBmMWI3ZmJmMGUiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU0FLU0hJIEtVS1JFSkEiLCJwaWN0dXJlIjoiaHR0cHM6Ly9saDMuZ29vZ2xldXNlcmNvbnRlbnQuY29tL2EvQUNnOG9jS0RTTXJZWkFCV3ZyY0VkVG5YU0QxT2RfRzBsYTdDNVZURzAwLWhkMDNhSnE4aVNnPXM5Ni1jIiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3BhdGhsZW5zLWE4OGVlIiwiYXVkIjoicGF0aGxlbnMtYTg4ZWUiLCJhdXRoX3RpbWUiOjE3NjczNDQ2MTUsInVzZXJfaWQiOiJ5U2ZQYU43ekNjWDNnM1U0TW9LMVRhaFVWb1cyIiwic3ViIjoieVNmUGFON3pDY1gzZzNVNE1vSzFUYWhVVm9XMiIsImlhdCI6MTc2NzM0NDYxNSwiZXhwIjoxNzY3MzQ4MjE1LCJlbWFpbCI6IjIwMjMuc2Frc2hpLmt1a3JlamFAdmVzLmFjLmluIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZ29vZ2xlLmNvbSI6WyIxMDUwMzc2OTcyMzE1NTMxMzg2NDAiXSwiZW1haWwiOlsiMjAyMy5zYWtzaGkua3VrcmVqYUB2ZXMuYWMuaW4iXX0sInNpZ25faW5fcHJvdmlkZXIiOiJnb29nbGUuY29tIn19.gj6ExgyhD21bYDIDQJ4Bllc7Hvxt_vCJvBpch9wFIBU5BCWH-91uK87ykfSyVFzv9d_fXCVowXTDpG1gOC7QOtZH74qQjqzePpIRor4xrykc1n9KM4DSss5L_Hmhm7QBk2BOkL9YUsSudAqTeEQuPdMud_R2ILNOT958RF-DvZzkow4biQOQYCpOzsvGW6op4wFPjzDqLV6JQ8wV83w7bVZv1-2-l00ZlcrovrrVonlawhI6lrilpYMGdXWaqIQnI2O-04e1z22XebbAg7xb5VUE_soIbjXLKfun6pfNnG676unqz3SVmNtvIZsMuT050Uun_4iYNkKTh6_wHOqD7g' // Uncomment and add a valid token for real test
      }
    });
    console.log('Test Success:', res.data);
  } catch (err) {
    if (err.response) {
      console.error('Test Error:', err.response.status, err.response.data);
    } else {
      console.error('Test Error:', err.message);
    }
  }
}

testEducationState();
