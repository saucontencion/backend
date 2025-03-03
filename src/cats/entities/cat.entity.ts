import { BreedType } from '../../common/enum/breedType.enum';
import { Zookeeper } from '../../zookeeper/entities/zookeeper.entity';
import { Entity, PrimaryGeneratedColumn, Column, DeleteDateColumn, ManyToOne } from 'typeorm';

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
   /*     @Column({ type:'enum',enum: BreedType , nullable: true })  sqlite no soporta enum */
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
