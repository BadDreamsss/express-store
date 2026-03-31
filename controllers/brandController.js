import models from '../models/models.js';

class BrandController {
    async create(req, res){
        try {
            const { name } = req.body;
            const brand = await models.Brand.create({ name });

            return res.status(201).json(brand);
        } catch (err) {
            res.status(500).json({ message: 'Internal Server Error' });
            console.error(err);
        }
    }

    async getAll(req, res){
        try {
            const brands = await models.Brand.findAll();
            return res.status(200).json(brands);
        } catch (err) {
            res.status(500).json({ message: 'Internal Server Error' });
            console.error(err);
        }

    }
}

const brandController = new BrandController();
export default brandController;