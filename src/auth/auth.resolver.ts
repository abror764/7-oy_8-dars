import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';

@Resolver()
export class AuthResolver {
    constructor(private readonly authService: AuthService) { }

    @Mutation(() => String)
    async register(
        @Args('email') email: string,
        @Args('password') password: string,
    ) {
        const res = await this.authService.register(email, password);
        return `${res.message} | Token: ${res.token}`;
    }

    @Mutation(() => String)
    async login(
        @Args('email') email: string,
        @Args('password') password: string,
    ) {
        const res = await this.authService.login(email, password);
        return `${res.message} | Token: ${res.token}`;
    }
}
