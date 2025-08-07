import crypto from 'crypto';


export function generateSecureOTP(): string {
    // Generate a random number from a secure source
    const secureRandomNumber = crypto.randomInt(100000, 999999);
    return secureRandomNumber.toString();
  }

