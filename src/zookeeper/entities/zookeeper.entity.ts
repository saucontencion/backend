import { Cat } from "src/cats/entities/cat.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Zookeeper {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(() => Cat, (cat) => cat.zookeeper)
    catsAssigned: Cat[]
}
