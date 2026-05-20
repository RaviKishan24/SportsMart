const express =require("express")
const {FetchAllProduct,GetSingleProduct,AddNewProduct, SearchProduct, GetProductByCategory} = require("../Controller/product")

const productRouter=express.Router()
productRouter.get("/fetch-allproduct",FetchAllProduct)
productRouter.post("/add-newproduct",AddNewProduct)
productRouter.get('/search', SearchProduct);

productRouter.get('/category/:category', GetProductByCategory);
productRouter.get("/:productid", GetSingleProduct);

module.exports=productRouter;
