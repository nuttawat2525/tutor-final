import { Router } from 'express'

const productRouter = Router()

    // get all
    productRouter.get('/', (req, res) => {
    res.status(200).json({ message: "get Product success"});
});

    // get by id
    productRouter.get('/:productId', (req, res) => {
        const productId = req.params.productId;

        res.status(200).json({ message: "get Product success"});
});

    // create product
    productRouter.post('/', (req, res) => {
        res.status(201).json({ message: "create Product success"});
});
    
    // update product
    productRouter.put('/:productId', (req, res) => {
        res.status(200).json({ message: "update Product success"});
});

    // delete product
    productRouter.delete('/:productId', (req, res) => {
        res.sendStatus(204);
});
export default productRouter


