const APPS_SCRIPT_URL = "        const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyAfTz_mLxAana46xe0IbaEDMj-QC1jBQ-nSWTOCgzN5Ay636QyeNo20fJmYNHkAsWxBQ/exechttps://script.google.com/macros/s/AKfycby82AahVh5QDD3lIyBRhgK9IuWIMeZZY3F6ce4sLTXQSSw8NfX1XJ4j_Ns-Wd5jVZLYXw/exec';"; // replace with deployed Web App URL

async function login(email, password) {
  const payload = {
    action: "login",
    email: email,
    password: password
  };

  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  console.log(result);
  alert(result.message);
}

async function addToCart(userEmail, itemName, quantity) {
  const payload = {
    action: "addToCart",
    userEmail,
    itemName,
    quantity
  };

  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  console.log(result);
  alert(result.message);
}
