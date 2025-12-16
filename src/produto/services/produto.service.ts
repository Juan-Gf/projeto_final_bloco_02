import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Produto } from "../entities/produto.entity";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";
import { CategoriaService } from "../../categoria/services/categoria.service";

@Injectable()
export class ProdutoService{
    
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private categoriaService: CategoriaService
    ){}

    async findAll(): Promise<Produto[]>{
        return await this.produtoRepository.find({
            relations:{
                categoria: true
            }
        })
    }

    async findById(id: number): Promise<Produto>{

        let produto = await this.produtoRepository.findOne({
            where: {
                id
            },
            relations: {
                categoria: true
            }
        })

        if(!produto){
            throw new HttpException("Produto não Localizado", HttpStatus.NOT_FOUND)
        }

        return produto
    }

    async findByNome(nome: string): Promise<Produto[]>{
        let produto: Produto[] = await this.produtoRepository.findBy({
            nome: ILike(`%${nome}%`)
        })
        
        if(produto.length == 0){
                throw new HttpException("Produto não localizado!", HttpStatus.NOT_FOUND)
        }
        
        return this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categoria: true
            }
        }
        )

    }s

    async createProduto(produto: Produto): Promise<Produto>{

        if(produto.categoria){

            let categoria = await this.categoriaService.findById(produto.categoria.id)

            if(!categoria){
                throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND)
            }

            return await this.produtoRepository.save(produto)

        }

        return await this.produtoRepository.save(produto)

    }

    async updateProduto(produto: Produto): Promise<Produto | any >{

        let buscaProduto = await this.findById(produto.id)

        if(!buscaProduto || !produto.id){
           throw new HttpException("Produto não Localizado", HttpStatus.NOT_FOUND)
        }

         return this.produtoRepository.save(produto)

    }

    async deleteProduto(id: number): Promise<DeleteResult | any >{

        let buscaProduto = await this.findById(id)

        if(buscaProduto){
            return this.produtoRepository.delete(id)
        }
    }


}