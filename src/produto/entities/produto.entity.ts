import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";


@Entity({ name: "tb_produtos" })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
     @Column('decimal', { precision: 10, scale: 2 })
    valor: number;

    @IsNotEmpty()
    @Column({ length: 15, nullable: false })
    disponivel: string;

    @IsNotEmpty()
    @Column({ length: 500, nullable: false })
    principioAtivo: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: 'CASCADE'
    })
    categoria: Categoria;

    }