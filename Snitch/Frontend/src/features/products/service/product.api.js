import axios from "axios";

const productApiInstance = axios.create({
    baseURL: "/api/products",
    withCredentials: true,
})

export async function createProduct(formData) {
    const response = await productApiInstance.post("/", formData)

    return response.data
}

export async function getSellerProduct() {
    const response = await productApiInstance.get("/seller")
    return response.data
}

export async function getAllProducts() {
    const response = await productApiInstance.get("/")
    return response.data
}

export async function getProductById(productId) {
    const response = await productApiInstance.get(`/detail/${productId}`)
    return response.data
}

export async function addProductVariant(productId, variantData) {
    const formData = new FormData();
    
    formData.append('attributes', JSON.stringify(variantData.attributes));
    formData.append('stock', variantData.stock);
    formData.append('priceAmount', variantData.priceAmount);
    
    if (variantData.images && Array.isArray(variantData.images)) {
        variantData.images.forEach((img) => {
            if (img?.file) formData.append('images', img.file);
        });
    }

    const response = await productApiInstance.post(`/${productId}/variants`, formData)
    return response.data
}