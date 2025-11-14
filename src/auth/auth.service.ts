import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private notificationsService: NotificationsService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    
    await this.usersService.updateLastLogin(user.id);
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        kycStatus: user.kycStatus,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
      },
    };
  }

  async register(userData: any) {
    const existingUser = await this.usersService.findByEmail(userData.email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const user = await this.usersService.create(userData);
    
    // Create email verification token
    const emailVerificationToken = crypto.randomBytes(32).toString('hex');
    await this.usersService.update(user.id, { emailVerificationToken });

    // Send verification email
    await this.notificationsService.sendEmailVerification(user.email, emailVerificationToken);

    const { password, ...result } = user;
    return result;
  }

  async validateGoogleUser(profile: any): Promise<User> {
    let user = await this.usersService.findByGoogleId(profile.id);
    
    if (!user) {
      user = await this.usersService.findByEmail(profile.emails[0].value);
      if (user) {
        // Link Google account to existing user
        user = await this.usersService.update(user.id, { googleId: profile.id });
      } else {
        // Create new user from Google profile
        user = await this.usersService.create({
          email: profile.emails[0].value,
          firstName: profile.name.givenName,
          lastName: profile.name.familyName,
          googleId: profile.id,
          isEmailVerified: true,
          avatar: profile.photos[0].value,
        });
      }
    }
    
    return user;
  }

  async validateFacebookUser(profile: any): Promise<User> {
    let user = await this.usersService.findByFacebookId(profile.id);
    
    if (!user) {
      user = await this.usersService.findByEmail(profile.emails[0].value);
      if (user) {
        // Link Facebook account to existing user
        user = await this.usersService.update(user.id, { facebookId: profile.id });
      } else {
        // Create new user from Facebook profile
        user = await this.usersService.create({
          email: profile.emails[0].value,
          firstName: profile.name.givenName,
          lastName: profile.name.familyName,
          facebookId: profile.id,
          isEmailVerified: true,
          avatar: profile.photos[0].value,
        });
      }
    }
    
    return user;
  }

  async verifyEmail(token: string) {
    const user = await this.usersService.findByEmailVerificationToken(token);
    if (!user) {
      throw new UnauthorizedException('Invalid verification token');
    }

    return this.usersService.verifyEmail(user.id);
  }

  async requestPasswordReset(email: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      return; // Don't reveal if user exists
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    await this.usersService.update(user.id, { passwordResetToken: resetToken });

    await this.notificationsService.sendPasswordReset(email, resetToken);
  }

  async resetPassword(token: string, newPassword: string) {
    const user = await this.usersService.findByPasswordResetToken(token);
    if (!user) {
      throw new UnauthorizedException('Invalid reset token');
    }

    await this.usersService.update(user.id, {
      password: newPassword,
      passwordResetToken: null,
    });

    return { message: 'Password reset successful' };
  }

  async sendPhoneVerification(phoneNumber: string) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const user = await this.usersService.findByPhone(phoneNumber);
    
    if (user) {
      await this.usersService.update(user.id, { phoneVerificationCode: code });
      await this.notificationsService.sendSmsVerification(phoneNumber, code);
    }

    return { message: 'Verification code sent' };
  }

  async verifyPhone(phoneNumber: string, code: string) {
    const user = await this.usersService.findByPhone(phoneNumber);
    if (!user || user.phoneVerificationCode !== code) {
      throw new UnauthorizedException('Invalid verification code');
    }

    return this.usersService.verifyPhone(user.id);
  }

  async refreshToken(user: User) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
