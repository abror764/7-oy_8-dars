import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService) { }

    async register(email: string, password: string) {
        const exists = await this.userService.findByEmail(email);
        if (exists) throw new Error('Email already egsist');

        const hashed = await bcrypt.hash(password, 10);

        const user = await this.userService.create({
            email,
            password: hashed,
        });

        return {
            message: 'User created',
            token: this.generateToken(user.id),
        };
    }

    async login(email: string, password: string) {
        const user = await this.userService.findByEmail(email);
        if (!user) throw new Error('User not found');

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) throw new Error('Incorrect password');

        return {
            message: 'Logged in',
            token: this.generateToken(user.id),
        };
    }

    private generateToken(id: string) {
        return jwt.sign({ id }, 'SECRET_KEY', { expiresIn: '7d' });
    }
}
