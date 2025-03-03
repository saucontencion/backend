import { IsOptional } from "class-validator";
import { Role } from "src/common/enum/role.enum";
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
  
    @Column({ type:'enum' ,default: Role.User , enum: Role})
    role: Role;

    @DeleteDateColumn({nullable:true})
    deletedAt?: Date;
  }