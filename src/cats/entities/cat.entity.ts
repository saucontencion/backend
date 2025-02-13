import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum BreedType {
    Siamese = 'Siamese',
    Persian = 'Persian',
    MaineCoon = 'MaineCoon',
    Bengal = 'Bengal',
    Sphynx = 'Sphynx',
    quiterril = 'quiterril'
}

@Entity()
export class Cat {
    @PrimaryGeneratedColumn()
    id: number;
    @Column( {nullable: true})
    name: string;
    @Column( {nullable: true})
    age: number;
    @Column( {nullable: true})
    breed: string;
    @Column( {nullable: true})
    code: string;
    @Column( {nullable: true})
    isadopted: boolean;
    @Column('simple-array', {nullable: true})
    favoriteToys: string[];
    @Column('json',{nullable: true})
    nicknameForEnv: any;
    @Column({ type: 'varchar', nullable: true }) // Usa 'varchar' en la base de datos
    breedType: BreedType; // Usa el enum de TypeScript
}
