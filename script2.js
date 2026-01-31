const coinImages = {
  bitcoin: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
  ethereum: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
  solana: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
  tether: "https://assets.coingecko.com/coins/images/325/large/Tether-logo.png",
  ripple: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
  cardano: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
  dogecoin: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
  litecoin: "https://assets.coingecko.com/coins/images/2/large/litecoin.png",
  polkadot: "https://assets.coingecko.com/coins/images/12171/large/polkadot.png"
};

const coinSymbols = {
  bitcoin: "BTCUSDT",
  ethereum: "ETHUSDT",
  solana: "SOLUSDT",
  tether: "USDTUSDT", // ثابت میمونه
  ripple: "XRPUSDT",
  cardano: "ADAUSDT",
  dogecoin: "DOGEUSDT",
  litecoin: "LTCUSDT",
  polkadot: "DOTUSDT"
};

const coinBackup = {
  bitcoin: { price: 0, change: 0 },
  ethereum: { price: 0, change: 0 },
  solana: { price: 0, change: 0 },
  tether: { price: 1, change: 0 },
  ripple: { price: 0, change: 0 },
  cardano: { price: 0, change: 0 },
  dogecoin: { price: 0, change: 0 },
  litecoin: { price: 0, change: 0 },
  polkadot: { price: 0, change: 0 }
};

async function updateCoins() {
  for (let coin in coinSymbols) {
    const imgEl = document.getElementById(coin + "-img");
    const priceEl = document.getElementById(coin + "-price");
    const changeEl = document.getElementById(coin + "-change");

    if(imgEl) imgEl.src = coinImages[coin];

    if(coin === "tether") {
      coinBackup[coin].price = 1;
      coinBackup[coin].change = 0;
      if(priceEl) priceEl.innerText = "$1.00";
      if(changeEl) { changeEl.innerText = "+0.00%"; changeEl.className = "up"; }
      continue;
    }

    try {
      const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${coinSymbols[coin]}`);
      const data = await res.json();

      const price = parseFloat(data.lastPrice);
      const change = parseFloat(data.priceChangePercent);

      coinBackup[coin].price = price;
      coinBackup[coin].change = change;

      if(priceEl) priceEl.innerText = "$" + price.toFixed(2).toLocaleString();
      if(changeEl) {
        changeEl.innerText = (change >= 0 ? "+" : "") + change.toFixed(2) + "%";
        changeEl.className = change >= 0 ? "up" : "down";
      }

    } catch(err) {
      console.error("Error fetching", coin, err);

      if(priceEl) priceEl.innerText = "$" + coinBackup[coin].price.toFixed(2).toLocaleString();
      if(changeEl) {
        const change = coinBackup[coin].change;
        changeEl.innerText = (change >= 0 ? "+" : "") + change.toFixed(2) + "%";
        changeEl.className = change >= 0 ? "up" : "down";
      }
    }
  }
}

// آپدیت هر 1 ثانیه
updateCoins();
setInterval(updateCoins, 1000);
