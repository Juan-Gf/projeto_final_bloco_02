import { IsDate, IsDecimal, IsInt, IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { DataSource } from "typeorm/browser";

@Entity({name: 'tb_produto'})
export class Produto{

    @PrimaryGeneratedColumn()
    id: number

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nome: string

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    descricao: string

    @IsNotEmpty()
    @Column({type: 'decimal', precision: 10, scale: 2, default: 0}) 
    preco: number

    @UpdateDateColumn()
    date_lote: Date

    @IsNotEmpty()
    @Column({nullable: false})
    @IsInt()
    estoque: number


    @ManyToOne(() => Categoria, (categoria) => categoria.produto,{
       onDelete: "CASCADE"
    })
    categoria: Categoria

}