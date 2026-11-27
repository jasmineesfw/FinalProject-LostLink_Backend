import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // REGISTER
  @Post('register')
  @ApiOperation({ summary: 'Mendaftar user baru' })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // LOGIN
  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  // GET CURRENT USER
  @Get('me')
  @ApiOperation({ summary: 'Mengetahui user yang sedang login saat ini' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  getMe(@Req() req: any) {
    return {
      message: 'Current user retrieved successfully',
      user: req.user,
    };
  }
}
