import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { SyncUserDto } from './dto/sync-user.dto';
import * as bcryptjs from "bcryptjs"
import { JwtService } from '@nestjs/jwt';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { Role } from 'src/common/enum/role.enum';

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService,
        private readonly jwtService:JwtService
    ) {}

    private normalizeEmail(email: string) {
        return email.trim().toLowerCase();
    }

    async login({email,password}:LoginDto){
        const user = await this.userservice.findOneEmailWithPasword(this.normalizeEmail(email))
        if (!user) {
            throw new UnauthorizedException("Invalid email");
        }
        if (!user.password || !(await bcryptjs.compare(password, user.password))) {
            throw new UnauthorizedException("invalid password")
        }
        const payload = {email: user.email,role:user.role};
        const token = await this.jwtService.signAsync(payload)
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token,
        }
    }
    async register( register :RegisterDto){
        const {name,password,email} = register;
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.userservice.findbyEmail(normalizedEmail)
        if (user) {
            throw new BadRequestException("Ya existe una cuenta con este correo")
        }
        const created = await this.userservice.create({
            name: name.trim(),
            email: normalizedEmail,
            password: await bcryptjs.hash(password,10),
        })
        return {
            id: created.id,
            name: created.name,
            email: created.email,
            role: created.role,
        }
    }
    async getRole(email: string) {
        const user = await this.userservice.findbyEmail(this.normalizeEmail(email));
        if (!user) {
            throw new UnauthorizedException("Invalid email");
        }
        return { email: user.email, role: user.role };
    }

    async syncUser({ email, name }: SyncUserDto) {
        const normalizedEmail = this.normalizeEmail(email);
        const trimmedName = name?.trim();
        let user = await this.userservice.findbyEmail(normalizedEmail);

        if (!user) {
            user = await this.userservice.create({
                email: normalizedEmail,
                name: trimmedName || normalizedEmail.split("@")[0],
                password: null,
                role: Role.User,
            });
        } else if (trimmedName && !user.name) {
            await this.userservice.update(user.id, { name: trimmedName });
            user.name = trimmedName;
        }

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
    }

    async clearPassword(email: string) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.userservice.findbyEmail(normalizedEmail);
        if (!user) {
            return { ok: true };
        }
        await this.userservice.update(user.id, { password: null });
        return { ok: true };
    }

    async setPassword(email: string, password: string) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.userservice.findbyEmail(normalizedEmail);
        if (!user) {
            throw new UnauthorizedException("Invalid email");
        }
        const hashedPassword = await bcryptjs.hash(password, 10);
        await this.userservice.update(user.id, { password: hashedPassword });
        return { ok: true };
    }

    // TODO(limpieza): demo sin uso, solo llamado desde GET /auth/profile; cambia el rol a zoo.
    async zooup (user:RequestWithUser) {
        const {id} = await this.userservice.findbyEmail(user.email)
        await this.userservice.update(id,{role: Role.Zoo}) 
        const payload = {email: user.email, role: Role.Zoo};
        const token = await this.jwtService.signAsync(payload)
        return  {...user, token}
    }
}
