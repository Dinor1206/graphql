import { Injectable } from "@nestjs/common";
import { Args, Mutation } from "@nestjs/graphql";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
  [x: string]: any;
  constructor(private jwt: JwtService) {}

  login(username: string) {
    return this.jwt.sign({ username });
  }

  @Mutation(() => String)
  register(@Args("username") username: string): string {
    // shu yerda siz yangi foydalanuvchi yaratishingiz mumkin (DB ga saqlash)
    return this.AuthService.login(username); // token qaytarish
  }
}
