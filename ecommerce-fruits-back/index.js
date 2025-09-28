import express from 'express';
import mongod from './db/mongo-db.js';
import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js'
import stripeMethods from './services/stripe.js';
import cors from 'cors';
import multer from 'multer';

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'public/uploads')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      const fileName = `${file.fieldname}-${uniqueSuffix}.${file.mimetype.split("/")[1]}`
      cb(null, fileName)
    }
  })

const upload = multer({ storage: storage })

mongoose.connect(mongod.getUri()).then(() => {
    const app = express();

    app.use(express.static('public'))

    app.use(cors());
    app.use(express.json());
    
    app.get("/health", (req,res) => {
        res.send("Alive");
    });

    app.post("/users/login", async (req,res) => {
        const {
            username
        } = req.body;
        const user = await User.create({username});
        res.send(user)
    })

    app.post("/products", upload.single("photo"), async (req, res) => {
        const {
            name, price, category
        } = req.body;
        //category pode ser: "fresh", "protein", "fruits"
        console.log("file", req.file);
        const stripeProduct = await stripeMethods.addProduct({
            name: name,
            default_price_data: {
                currency: 'BRL',
                unit_amount: parseInt(parseFloat(price) * 100)
            }
        })
        console.log(stripeProduct);
        const produto = await Product.create({
            name: name,
            price: price,
            category: category,
            photo: req.file.filename,
            stripe_id: stripeProduct.default_price
        })
        res.send(produto);
    })

    app.get("/products", async (req, res) => {
        const products = await Product.find({});
        res.send(products);
    })

    app.post("/shopping-car/checkout", async (req, res) => {
        const { items } = req.body;
        const line_items = items.map((e) => {
            return {
                quantity: e.quantity,
                price: e.product.stripe_id
            }
        });
        const paymentLink = await stripeMethods.createPaymentLink({line_items});
        res.send(paymentLink);
    })

    app.listen(3000, ()=>{console.log('api no ar!')});
}).catch(() => {
    console.log("Erro ao conectar no banco")
})


