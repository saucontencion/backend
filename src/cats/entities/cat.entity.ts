import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Cat {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    age: number;
    @Column()
    breed: string;
    @Column()
    code: string;
    @Column()
    isadopted: boolean;
    @Column('simple-array', {nullable: true})
    favoriteToys: string[];
    @Column('json',{nullable: true})
    nicknameForEnv: any;
    @Column('enum', { enum: ['Siamese', 'Persian', 'MaineCoon', 'Bengal', 'Sphynx','quiterril'], nullable: true })
    breedType: string;
}
