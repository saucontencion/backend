import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Cat {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    name: string;
    age: number;
    breed: string;
    code: string;
    description: string;
    isadopted: boolean;
}
