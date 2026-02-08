import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductEntity } from './products.entity';
 
@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly svc: ProductsService) {}
 
  @Get()
  @ApiOperation({ summary: 'Listar productos' })
  @ApiResponse({ status: 200, type: ProductEntity, isArray: true })
  findAll() {
    return this.svc.findAll();
  }
 
  @Get(':id')
  @ApiOperation({ summary: 'Obtener producto por ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: ProductEntity })
  @ApiResponse({ status: 404, description: 'No existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.svc.findOne(id);
  }
 
  @Post()
  @ApiOperation({ summary: 'Crear producto' })
  @ApiResponse({ status: 201, type: ProductEntity })
  create(@Body() dto: CreateProductDto) {
    return this.svc.create(dto);
  }
 
  @Put(':id')
  @ApiOperation({ summary: 'Actualizar producto' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, type: ProductEntity })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.svc.update(id, dto);
  }
 
  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar producto' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'OK' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.svc.remove(id);
    return { ok: true };
  }
}