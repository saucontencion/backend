/*  no se esta validando porque el la validacion deberia ser en el controlador */
export class CreateUserDto {
    email:string
    password?:string | null
    name?:string
    role?:string
}
