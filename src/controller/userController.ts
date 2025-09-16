import { Request, Response, NextFunction } from 'express';
import User from '../models/user';
import { UserDTO } from '../models/user.dto';
import { UserFilter } from "../filter/userFilter";
import { v4 as uuidv4 } from 'uuid';


class UserController {

    constructor() {
        this.getAll = this.getAll.bind(this);
        this.update = this.update.bind(this);
        this.getByID = this.getByID.bind(this);
        this.create = this.create.bind(this);
        this.destroy = this.destroy.bind(this);
    }

    async getAll(req: Request, res: Response, next: NextFunction) {
        const where = UserFilter.build(req.query);
        const pessoas: Array<UserDTO> = await User.findAll({where}) as any as Array<UserDTO>;
        res.json(pessoas);
    }

    async update(req: Request, res: Response, next: NextFunction) {
        const { id } = req.params;
        await User.update(
            {
                nome: req.body.nome,
                cpf: req.body.cpf,
                dataNascimento: new Date(req.body.dataNascimento)
            },
            {
                where: {
                    id,
                },
            },
        );
        res.status(200).json({ message: `Usuario ${req.body.nome} atualizado com sucesso!` });
    }

    async getByID(req: Request, res: Response, next: NextFunction) {
        const { id } = req.params;
        const pessoa = await User.findByPk(id);
        res.json(pessoa);
    }

    async create(req: Request, res: Response, next: NextFunction) {
        await User.create({
            id: uuidv4(),
            nome: req.body.nome,
            cpf: req.body.cpf,
            dataNascimento: new Date(req.body.dataNascimento)
        });
        res.status(201).json({ message: `Usuario ${req.body.nome} criado com sucesso!` });
    }

    async destroy(req: Request, res: Response, next: NextFunction) {
        const { id } = req.params;
        await User.destroy({
            where: {
                id,
            }
        })
        res.status(201).json({ message: `Usuario foi deletado com sucesso!` });
    }
}

export default new UserController();