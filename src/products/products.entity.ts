import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
 
@Entity({ name: 'products' })
export class ProductEntity {
  @PrimaryGeneratedColumn()
  id!: number;
 
  @Column({ type: 'nvarchar', length: 200 })
  name!: string;
 
  @Index()
  @Column({ type: 'nvarchar', length: 80, nullable: true })
  sku?: string | null;
 
  @Column({ type: 'decimal', precision: 18, scale: 2 })
  price!: number;
 
  @Column({ type: 'int' })
  stock!: number;
 
  @CreateDateColumn({ type: 'datetime2' })
  createdAt!: Date;
 
  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt!: Date;
}