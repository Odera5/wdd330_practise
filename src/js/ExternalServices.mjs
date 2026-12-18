const baseURL = import.meta.env.VITE_SERVER_URL;
async function convertToJson(res) {
  const jsonResponse = await res.json();
  console.log(res.ok);
  if (res.ok) {
    return jsonResponse;
  } else {
    console.log(jsonResponse);
    throw {
      name: "ServerError",
      message: jsonResponse || "An error occurred",
      status: res.status,
    };
  }
}

export default class ExternalServices {
  async getData(category) {
    const response = await fetch(`${baseURL}products/search/${category} `);
    const data = await convertToJson(response);
    return data.Result;
  }
  async findProductById(id) {
    const products = await this.getData();
    return products.find((item) => item.Id === id);
  }
  async checkout(order) {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    };
    const response = await fetch(`${baseURL}checkout`, options);
    return convertToJson(response);
  }
}
