import * as crypto from 'crypto-js';
import { Injectable } from '@angular/core';

export class HOTP {
  private DIGITS_POWER = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000];
  private CODE_DIGITS = 8;

  constructor() { }

  generateOTP(key, counter, offset: number = 0) {
    const offsetNum = offset || 0;
    const hashWords = this.hmacSha1(key, counter.toString(16));
    const otp = this.extractOtp(hashWords, offsetNum);
    return otp;
  }

  hmacSha1(key, messageHex) {
    const counterHex = this.lpad(messageHex, 16);
    const keyBytes = crypto.enc.Utf8.parse(key);
    const msgBytes = crypto.enc.Hex.parse(counterHex);
    const hashBytes = crypto.HmacSHA1(msgBytes, keyBytes);
    return hashBytes;
  }

  lpad(value, length) {
    length = length || 32;
    return '0'.repeat(length - value.length) + value;
  }

  extractOtp(hashWords, offset) {
    const hash = this.uint8array(hashWords);
    // tslint:disable-next-line:no-bitwise
    const binary = ((hash[offset] & 0x7f) << 24) | ((hash[offset + 1] & 0xff) << 16) |
      // tslint:disable-next-line:no-bitwise
      ((hash[offset + 2] & 0xff) << 8) | (hash[offset + 3] & 0xff);
    const otp = binary % this.DIGITS_POWER[this.CODE_DIGITS];
    return this.lpad(otp.toString(10), this.CODE_DIGITS);
  }

  uint8array(wordArray) {
    const words = wordArray.words;
    const sigBytes = wordArray.sigBytes;

    // Convert
    const u8 = new Uint8Array(sigBytes);
    for (let i = 0; i < sigBytes; i++) {
      // tslint:disable-next-line:no-bitwise
      const byte = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 0xff;
      u8[i] = byte;
    }
    return u8;
  }
}
