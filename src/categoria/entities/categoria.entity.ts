import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";



@Entity({  name: "tb_categorias" })
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    tipo: string;

    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    descricao: string;


}