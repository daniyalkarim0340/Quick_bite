import { Router } from "express";
import rateLimit from "express-rate-limit";
import { productSchema } from "../schemas/product.schema.js";
import { schemaValidation } from "../middlewares/schemaValidation.js";
import { imagemulter } from "../middlewares/multer.js";
import { createProduct, getProductById, getAllProducts, getProductsByCategory, deleteProduct, updateProduct } from "../controller/productcontrollar.js";


const ProductRoute = Router();
const upload = imagemulter(3, ["image/png", "image/jpeg", "image/jpg","image/webp"]);
const uploadProductImages = upload.fields([
    { name: "images", maxCount: 5 },
    { name: "image", maxCount: 1 }
]);

// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 200, // maximum number of requests per windowMs
//     legacyHeaders: false, // disable the `X-RateLimit-*` headers
//     standardHeaders: true, // enable the `RateLimit-*` headers
//     handler: (req, res) => {
//         return res.status(429).json({
//             message: "Too many requests, please try again later.",
//         });
//     },
// });

// ProductRoute.use(limiter)

ProductRoute.post("/createproduct", uploadProductImages, schemaValidation(productSchema), createProduct);

ProductRoute.get("/getallproducts", getAllProducts);

ProductRoute.get("/getproduct/:id", getProductById);
//  GET /api/products?category=Burgers
ProductRoute.get("/products", getProductsByCategory);

ProductRoute.delete("/deleteproduct/:id",deleteProduct)
ProductRoute.put("/updateproduct/:id", uploadProductImages, schemaValidation(productSchema), updateProduct);
export default ProductRoute;

