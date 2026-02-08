import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from './products.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
 
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly repo: Repository<ProductEntity>,
  ) {}
 
  async findAll(): Promise<ProductEntity[]> {
    return this.repo.find({ order: { id: 'DESC' } });
  }
 
  async findOne(id: number): Promise<ProductEntity> {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException(`Product ${id} no existe`);
    return p;
  }
 
  async create(dto: CreateProductDto): Promise<ProductEntity> {
    const entity = this.repo.create({
      name: dto.name,
      sku: dto.sku ?? null,
      price: dto.price,
      stock: dto.stock,
    });
    return this.repo.save(entity);
  }
 
  async update(id: number, dto: UpdateProductDto): Promise<ProductEntity> {
    const p = await this.findOne(id);
 
    // merge controlado
    if (dto.name !== undefined) p.name = dto.name;
    if (dto.sku !== undefined) p.sku = dto.sku ?? null;
    if (dto.price !== undefined) p.price = dto.price;
    if (dto.stock !== undefined) p.stock = dto.stock;
 
    return this.repo.save(p);
  }
 
  async remove(id: number): Promise<void> {
    const p = await this.findOne(id);
    await this.repo.remove(p);
  }
}