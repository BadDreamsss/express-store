import ApiError from "../error/ApiError.js";
import bcrypt from 'bcrypt';
import models from '../models/models.js';
import jwt from 'jsonwebtoken';

const generateJwt = (id, email, role) => {
    return jwt.sign({
            id: id, email: email, role: role,
        }, process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );
}

class UserController {
    async register(req, res){
        try {
            const { email, password, role } = req.body;
            if (!email || !password) {
                return res.status(400).send({ message: 'Bad request' });
            }
            const candidate = await models.User.findOne({ where: { email } });
            if (candidate) {
                return res.status(400).send({ message: 'User already exists' });
            }
            const hashPassword = await bcrypt.hash(password, 5);
            const user = await models.User.create({
                email, role, password: hashPassword
            });
            const basket = await models.Basket.create({ userId: user.id });
            const jwtToken = generateJwt(user.id, user.email, user.role);

            return res.json({jwtToken});
        } catch (err) {
            res.status(500).json({ message: 'Something went wrong.' });
            console.error(err);
        }
    }

    async login(req, res){
        const { email, password } = req.body;
        const user = await models.User.findOne({ where: { email }});
        if (!user) {
            return res.status(400).send({ message: 'User does not exist' });
        }
        let comparePassword = bcrypt.compareSync(password, user.password);
        if (!comparePassword) {
            return res.status(400).send({ message: 'Password is incorrect' });
        }

        const token = generateJwt(user.id, user.email, user.role);
        return res.json({token});
    }

    async check(req, res, next){
        const token = generateJwt(req.user.id, req.user.email, req.user.role);
        return res.json({token});
    }
}

const userController = new UserController();
export default userController;