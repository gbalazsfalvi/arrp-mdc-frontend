import { Injectable } from '@angular/core';
import { HOTP } from './HOTP';

const STORAGE_KEY = 'otp';

@Injectable()
export class OtpService {
  private generator = new HOTP();
  constructor() {
  }

  init(key: string, counter: number) {
    const obj: OtpObject = {
      type: 'hotpparams',
      otpKey: key ? key.trim().toUpperCase() : null,
      otpCounter: counter
    };
    this.updateOtpParam(obj);
  }

  async nextOtp(): Promise<number> {
    const stored = atob(sessionStorage.getItem(STORAGE_KEY));
    if (stored) {
      const otpObject: OtpObject = JSON.parse(stored);
      const otpCounter: number = otpObject.otpCounter;
      otpObject.otpCounter = otpCounter + 1;
      const otp = this.generator.generateOTP(otpObject.otpKey, otpObject.otpCounter);
      this.updateOtpParam(otpObject);
      return +otp;
    }
    return 0;
  }

  public updateOtpParam(otpParam: OtpObject) {
    const obj = {
      type: 'hotpparams',
      otpKey: otpParam.otpKey,
      otpCounter: otpParam.otpCounter
    };
    const json = JSON.stringify(obj);
    const base64 = btoa(json);
    sessionStorage.setItem(STORAGE_KEY, base64);
  }

  reset() {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

interface OtpObject {
  type: string;
  otpKey: string;
  otpCounter: number;
}

