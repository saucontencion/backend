import { IsOptional } from "class-validator";
import { Entity, PrimaryColumn, Column, DeleteDateColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id:number

    @Column({length:500})
    name:string

    @Column({ unique: true, nullable: false })
    email:string
   
    @Column({ nullable: false, select:false })
    password: string;
  
    @Column({ default: "user" })
    role: string;

    @DeleteDateColumn({nullable:true})
    deletedAt?: Date;
  }