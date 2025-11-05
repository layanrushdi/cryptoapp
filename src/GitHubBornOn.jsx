import { useState, useEffect } from 'react';
import { get } from 'aws-amplify/api';

function GitHubBornOn() {
  const [bornOn, setBornOn] = useState('');
  const [username, setUsername] = useState('');

  async function fetchBornOn() {
    try {
      const request = get({
        apiName: 'cryptoapi',
        path: '/born'
      });
      const response = await request.response;
      const data = await response.body.json();
      setUsername(data.githubUser);
      setBornOn(data.bornOn);
    } catch (err) {
      console.error('Error fetching born date:', err);
    }
  }

  useEffect(() => {
    fetchBornOn();
  }, []);

  return (
    <div>
      <h3>GitHub Info</h3>
      {bornOn ? (
        <p>
          <strong>
            The GitHub user {username} was born on {bornOn}
          </strong>
        </p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default GitHubBornOn;
