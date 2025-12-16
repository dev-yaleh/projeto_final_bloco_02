import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { ILike, In, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult } from "typeorm/browser";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private cateroriaRepository: Repository<Categoria>
) { }

    async findAll(): Promise<Categoria[]> {
        return await this.cateroriaRepository.find({
            relations: {
                produto: true
            }
                 });
    }

    async findById(id: number): Promise<Categoria> {

        const categoria = await this.cateroriaRepository.findOne({
            where: {
                id: id
            },
            relations: {
                produto: true
            }

        });

        if (!categoria)
            throw new HttpException(`Categoria não encontrada`, HttpStatus.NOT_FOUND);

        return categoria;
    }

    async findbyTipo(tipo: string[]): Promise<Categoria[]> {
        return await this.cateroriaRepository.find({
            where: {
                tipo: ILike(`%${tipo}%`)
            },
            relations: {
                produto: true
            }
            
        });
    }

    async create(categoria: Categoria): Promise<Categoria> {
        return await this.cateroriaRepository.save(categoria);
    }

    async update(categoria: Categoria): Promise<Categoria> {
        await this.findById(categoria.id);

        return await this.cateroriaRepository.save(categoria);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);

        return await this.cateroriaRepository.delete(id);
    }

    


}
