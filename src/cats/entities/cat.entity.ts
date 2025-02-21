import { Zookeeper } from 'src/zookeeper/entities/zookeeper.entity';
import { Entity, PrimaryGeneratedColumn, Column, DeleteDateColumn, ManyToOne } from 'typeorm';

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
    isadopted: boolean;
    
    @Column('simple-array', {nullable: true})
    favoriteToys: string[];
    
    @Column('json',{nullable: true})
    nicknameForEnv: any;
   
    @Column({ type: 'varchar', nullable: true }) // Usa 'varchar' en la base de datos
    breedType: BreedType; // Usa el enum de TypeScript

    @ManyToOne(()=>Zookeeper,(zookeeper)=>zookeeper.id, {
        // cascade: true,
        eager: true, // para que traiga las raza al hacer un findOne
      })
    zookeeper: Zookeeper

    @DeleteDateColumn()
    deletedAt: Date;
}
