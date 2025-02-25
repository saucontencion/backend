import { Entity, PrimaryColumn, Column, DeleteDateColumn } from "typeorm";

@Entity()
export class User {

    @PrimaryColumn()
    id:number

    @Column({length:500})
    name:string

    @Column({ unique: true, nullable: false })
    email:string
}
