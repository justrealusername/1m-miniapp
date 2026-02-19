const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/donate", async (req, res) => {

  const { amount } = req.body;

  const response = await axios.post(
    "https://pay.crypt.bot/api/createInvoice",
    {
      asset: "USDT",
      amount,
      description: "Помощь приюту 1М 🐾"
    },
    {
      headers: {
        "Crypto-Pay-API-Token": process.env.CRYPTO_TOKEN
      }
    }
  );

  res.json({
    pay_url: response.data.result.pay_url
  });
});

app.listen(3000, () =>
  console.log("Server started")
);
