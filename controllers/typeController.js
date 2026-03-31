import  models  from '../models/models.js';
import ApiError from '../error/ApiError.js';

class TypeController {
    async create(req, res){
        try {
            const { name } = req.body;
            const type = await models.Type.create({name});
            return res.status(201).json(type);
        } catch (err) {
            console.error(err);
        }
    }

    async getAll(req, res){
        try {
            const types = await models.Type.findAll();
            return res.status(200).json(types);
        } catch (err) {
            res.status(500).json({ message: 'Internal Server Error' });
            console.error(err);
        }
    }
}

const typeController = new TypeController();
export default typeController;