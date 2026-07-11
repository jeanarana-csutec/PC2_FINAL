import api from '../api/api'
import type { product, ProductResponse } from '../types/type'

export const productService={
    getProducts: async(page:number, size:number):Promise<ProductResponse>=>{
        const r = await api.get<ProductResponse>("/products",{params:{page, size},});
        return r.data;
    },
    getProductsById: async(id:number):Promise<product>=>{
        const r = await api.get<product>(`/products/${id}`);
        return r.data;
    },
}

export default productService;