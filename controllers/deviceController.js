import path from 'path';
import models from "../models/models.js";
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class DeviceController {
    async create(req, res){
        try {
            const { name, price, brandId, typeId, info } = req.body;
            const {img} = req.files;
            let infoValue = info;
            const fileName = crypto.randomUUID() + ".jpg";
            await img.mv(path.resolve(__dirname, `..`, 'static', fileName));

            const device = await models.Device.create({
                name,
                price,
                brandId,
                typeId,
                img: fileName,
            })

            if (infoValue) {
                infoValue = JSON.parse(info);
                infoValue.forEach(i =>
                    models.DeviceInfo.create({
                        title: i.title,
                        description: i.description,
                        deviceId: device.id
                    })
                );
            }

            return res.status(201).json(device);
        } catch (err) {
            res.status(500).json({ message: 'Internal Server Error' });
            console.error(err);
        }
    }

    async getAll(req, res){
        const { brandId, typeId, limit, page } = req.query;
        let pageValue = page || 1;
        let limitValue = limit || 9;

        let offset = pageValue * limitValue - limitValue
        let devices;

        if (!brandId && !typeId) {
            devices = await models.Device.findAndCountAll({limit, offset});
        }
        if (brandId && !typeId) {
            devices = await models.Device.findAndCountAll({ where: { brandId } });
        }
        if (!brandId && typeId) {
            devices = await models.Device.findAndCountAll({ where: { typeId } })
        }
        if (brandId && typeId) {
            devices = await models.Device.findAndCountAll({ where: {brandId, typeId} });
        }

        return res.status(200).json(devices);
    }

    async getOne(req, res) {
        try {
            const { id } = req.params;
            const device = await models.Device.findOne({
                where: { id },
                include: [{ models: models.DeviceInfo, as: 'info' }]
            });

            if(!device){
                return res.status(404).json({message:'No device found'});
            }

            return res.status(200).json(device);
        } catch (err) {
            res.status(500).json({ message: 'Internal Server Error' });
            console.error(err);
        }
    }
}

const deviceController = new DeviceController();
export default deviceController;