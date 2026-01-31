const coinImages = {
  bitcoin: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
  ethereum: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
  solana: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
  tether: "https://assets.coingecko.com/coins/images/325/large/Tether-logo.png", // اصلاح شد
  ripple: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
  cardano: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
  dogecoin: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
  litecoin: "https://assets.coingecko.com/coins/images/2/large/litecoin.png",
  polkadot: "https://assets.coingecko.com/coins/images/12171/large/polkadot.png"
};

// اصلاح شد: Toncoin → tether
const coinIds = ["bitcoin","ethereum","solana","tether","ripple","cardano","dogecoin","litecoin","polkadot"];

async function updateCoins() {
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinIds.join(",")}`;
  const res = await fetch(url);
  const data = await res.json();

  data.forEach(coin => {
    // ست کردن تصویر
    const imgEl = document.getElementById(coin.id + "-img");
    if(imgEl) imgEl.src = coinImages[coin.id];

    // ست کردن قیمت
    const priceEl = document.getElementById(coin.id + "-price");
    if(priceEl) priceEl.innerText = "$" + coin.current_price.toLocaleString();

    // ست کردن درصد تغییر
    const changeEl = document.getElementById(coin.id + "-change");
    if(changeEl) {
      changeEl.innerText = coin.price_change_percentage_24h.toFixed(2) + "%";
      changeEl.className = coin.price_change_percentage_24h >= 0 ? "up" : "down";
    }
  });
}

// آپدیت خودکار هر 30 ثانیه
updateCoins();
// setInterval(updateCoins, 30000);
setInterval(updateCoins, 1000); 
