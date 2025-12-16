import { HttpCode, HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Like, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";
import { promises } from "dns";
import { DeleteResult } from "typeorm/browser";



@Injectable()
export class CategoriaService{

    
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ){ }

    /* 1 */
    async findAll(): Promise<Categoria[]>{

        
        let categoria: Categoria[] = await this.categoriaRepository.find()

        if(categoria.length == 0){
            throw new HttpException("Não há categorias cadastradas!", HttpStatus.NOT_FOUND)
        }
       
        return categoria

    }
    

    /* 2 */
    async findById(id: number): Promise<Categoria>{
        
        let categoria = await this.categoriaRepository.findOne({
            where: {
                id
            }
        })

        if(!categoria){
            throw new HttpException("Categoria não localizada, vefirique o ID digitado!", HttpStatus.NOT_FOUND)
        }

        return categoria

    }

    /*3*/
    async findByNome(nome: string): Promise<Categoria[]>{
        return await this.categoriaRepository.find({
            where: { 
                nome: ILike(`%${nome}%`)
            }
        })

    }

     /* 4 */
    async crateCategoria(categoria: Categoria): Promise<Categoria>{

        let buscaCategoria = await this.categoriaRepository.findOne({
            where:{
                nome: ILike(`%${categoria.nome}%`)
            }
        })

        if(buscaCategoria && buscaCategoria.nome == categoria.nome){
           throw new HttpException("Categoria ja cadastrada", HttpStatus.CONFLICT)
        }

        return this.categoriaRepository.save(categoria)

    }


    /* 5 */
    async updateCategoria(categoria: Categoria): Promise<Categoria>{
        
        let buscaCategoria = await this.findById(categoria.id)

        if(!buscaCategoria || !categoria.id){
            throw new HttpException("Categoria não encontrada", HttpStatus.NOT_FOUND)
        }

        return await this.categoriaRepository.save(categoria)

    }

    /* 6 */
    async deleteCategoria(id: number): Promise<DeleteResult>{

        let buscaCategoria = await this.findById(id);

        return await this.categoriaRepository.delete(id);
    }


}