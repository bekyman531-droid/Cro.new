import { v4 as uuidv4 } from 'uuid';

export class CommonUtils {
  static generateReferralCode(): string {
    return uuidv4().substring(0, 8).toUpperCase();
  }

  static generateVerificationToken(): string {
    return uuidv4();
  }

  static calculateExperience(betAmount: number): number {
    return Math.floor(betAmount / 10);
  }

  static calculateLevel(experience: number): number {
    return Math.floor(experience / 1000) + 1;
  }

  static formatCurrency(amount: number, decimals = 2): string {
    return parseFloat(amount.toString()).toFixed(decimals);
  }

  static calculateCommission(amount: number, percentage: number): number {
    return parseFloat(((amount * percentage) / 100).toFixed(8));
  }

  static calculatePayout(betAmount: number, multiplier: number, houseEdge: number): number {
    const grossPayout = betAmount * multiplier;
    return parseFloat((grossPayout * (1 - houseEdge / 100)).toFixed(8));
  }

  static isValidUUID(uuid: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
  }
}
