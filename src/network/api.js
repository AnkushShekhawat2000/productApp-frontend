import axios from "axios";

// const baseUrl = "http://localhost:5000";
const baseUrl="https://productapp-backend-i7rt.onrender.com";
export const endpoints = {
  login: `${baseUrl}/auth/login`,
  signup: `${baseUrl}/auth/register`,
  products: `${baseUrl}/api/products`,
};

export class Auth {
  login = async (loginInfo) => {
    try {
      const response = await axios.post(endpoints.login, loginInfo);
      console.log("Login response:", response.data);
      const token = response.data.token;
      localStorage.setItem("token", token);

      if (response.data && response.data.status === 200) {
        return {
          success: true,
          message: response.data.message,
        };
      } else {
        return {
          success: false,
          message: response.data.message,
        };
      }
    } catch (error) {
      console.log("API call failed:", error.message);
      return {
        success: false,
        message: "Something went wrong",
      };
    }
  };

  signup = async (signupInfo) => {
    const httpConfig = {
      method: "POST",
      data: signupInfo,
    };

    try {
      const response = await axios(endpoints.signup, httpConfig);
      console.log("API response:", response.data);
      if (response.data.status === 201) {
        return {
          success: true,
          message: response.data.message,
        };
      } else {
        return {
          success: false,
          message: response.data.message,
        };
      }
    } catch (error) {
      console.log("API Call failed:", error.message);
      return {
        success: false,
        message: error.response?.data?.message,
      };
    }
  };
}

export async function getAllProducts() {
  const token = localStorage.getItem("token");
  const httpConfig = {
    method: "GET",
    headers: {
      Authorization: `Bearer: ${token}`,
    },
  };

  try {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const response = await axios(endpoints.products, httpConfig);
    return { success: true, data: response.data.data };
  } catch (error) {
    return { success: false, data: "Something went wrong" };
  }
}

export async function deleteProduct(productId) {
  const token = localStorage.getItem("token");

  const httpConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  try {
    const response = await axios.delete(
      `${endpoints.products}/${productId}`,
      httpConfig,
    );

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      data: "Something went wrong",
    };
  }
}

export async function getProductById(productId) {
  const token = localStorage.getItem("token");

  const httpConfig = {
    headers: {
      Authorization: `Bearer: ${token}`,
    },
  };

  try {
    const response = await axios.get(
      `${endpoints.products}/${productId}`,
      httpConfig,
    );

    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    console.error(
      "getProductById error ->",
      error.response?.data || error.message,
    );

    return {
      success: false,
      data: "Something went wrong",
    };
  }
}

export async function addProduct(productData) {
  const token = localStorage.getItem("token");

  const httpConfig = {
    method: "POST",
    headers: {
      Authorization: `Bearer: ${token}`,
      "Content-Type": "application/json",
    },
    data: productData,
  };

  try {
    const response = await axios(`${endpoints.products}`, httpConfig);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      data: "Something went wrong",
    };
  }
}

export async function editProduct(productId, updatedData) {
  const token = localStorage.getItem("token");

  const httpConfig = {
    method: "PUT",
    headers: {
      Authorization: `Bearer: ${token}`,
      "Content-Type": "application/json",
    },
    data: updatedData,
  };

  try {
    const response = await axios(
      `${endpoints.products}/${productId}`,
      httpConfig,
    );
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error(error.message);

    return {
      success: false,
      data: "Something went wrong",
    };
  }
}
