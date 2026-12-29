/*  no se esta validando porque el la validacion deberia ser en el controlador */
export class CreateUserDto {
    authSub?:string
    email?:string | null
    password?:string | null
    name?:string
    role?:string
}
