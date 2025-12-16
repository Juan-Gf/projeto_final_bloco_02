import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Inject, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";
import { Categoria } from "../entities/categoria.entity";

@Controller('/categorias')
export class CategoriaController{

    constructor( private readonly categoriaService: CategoriaService){}

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]>{
        return this.categoriaService.findAll()
    }

    @Get("/:id")
    @HttpCode(HttpStatus.OK)
    findById(@Param("id", ParseIntPipe) id: number): Promise<Categoria>{
        return this.categoriaService.findById(id)
    }

    @Get("/categorias/:nome")
    @HttpCode(HttpStatus.OK)
    findByNome(@Param("nome") nome: string): Promise<Categoria[]>{
        return this.categoriaService.findByNome(nome)
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    createCategoria(@Body() categoria: Categoria): Promise<Categoria>{
        return this.categoriaService.crateCategoria(categoria)
    }
    
    @Put()
    @HttpCode(HttpStatus.CREATED)
    updateCategoria(@Body() categoria: Categoria): Promise<Categoria>{
        return this.categoriaService.updateCategoria(categoria)
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteCategoria(@Param('id', ParseIntPipe) id: number){
        return this.categoriaService.deleteCategoria(id);
    }

}