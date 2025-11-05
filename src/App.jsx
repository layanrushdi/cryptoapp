import { useState, useEffect } from 'react';
import { get } from 'aws-amplify/api';
import './App.css';
import GitHubBornOn from './GitHubBornOn'; // ✅ new import

function App() {
  // State for coins and user input
  const [coins, updateCoins] = useState([]);
  const [input, updateInput] = useState({ limit: 5, start: 0 });

  // Handle input change
  function updateInputValues(type, value) {
    updateInput({ ...input, [type]: value });
  }

  // Fetch coin data
  async function fetchCoins() {
    const { limit, start } = input;

    try {
      const request = get({
        apiName: 'cryptoapi',
        path: `/coins?limit=${limit}&start=${start}`
      });

      const response = await request.response;
      const data = await response.body.json();
      console.log('data is', data);
      updateCoins(data.coins);
    } catch (error) {
      console.error('Error fetching coins:', error);
    }
  }

  // Fetch coins when the app loads
  useEffect(() => {
    fetchCoins();
  }, []);

  return (
    <div className="App">
      <h1>Crypto Coins</h1>

      <input
        onChange={e => updateInputValues('limit', e.target.value)}
        placeholder="limit"
      />
      <input
        placeholder="start"
        onChange={e => updateInputValues('start', e.target.value)}
      />

      <button onClick={fetchCoins}>Fetch Coins</button>

      {coins.map((coin, index) => (
        <div key={index}>
          <h2>{coin.name} - {coin.symbol}</h2>
          <h5>${coin.price_usd}</h5>
        </div>
      ))}

      {/* ✅ New section for GitHub info */}
      <GitHubBornOn />
    </div>
  );
}

export default App;
