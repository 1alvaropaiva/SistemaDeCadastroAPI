import { Op } from "sequelize";

export class UserFilter {
    static build(query: any) {
        const where: any = {};

        if (query.id) {
            where.id = query.id;
        }

        if (query.nome) {
            where.nome = { [Op.like]: `%${query.nome}%` };
        }

        if (query.cpf) {
            where.cpf = query.cpf;
        }

        return where;
    }
}