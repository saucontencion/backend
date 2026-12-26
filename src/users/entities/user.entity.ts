import { Entity, Column, DeleteDateColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id:number

    @Column({length:500})
    name:string

    @Column({ unique: true, nullable: false })
    email:string
   
    @Column({ nullable: true, select:false })
    password: string | null;
  /*     @Column({ type:'enum' ,default: Role.User , enum: Role})
    role: Role; enum no es soportado en sqlite
 */
    @Column({ default: 'user' })
    role: string;

    @DeleteDateColumn({nullable:true})
    deletedAt?: Date;
  }