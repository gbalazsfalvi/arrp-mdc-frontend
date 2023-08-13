export class HmacSha1HotpGenerator {
  private algorithm = 'SHA-1';

  constructor() { }

  /**
   * HOTP(K,C) = Truncate(HMAC(K,C)) & 0x7FFFFFFF
   */
  private async generate(key: string, counter: number): Promise<number> {
    const msg = this.intToBytes(counter);
    const hex = await hmac(new TextEncoder().encode(key), msg, this.algorithm);
    const bytes = this.hexToBytes(hex);
    return this.truncate(bytes);
  }

  /**
   * HOTP-Value = HOTP(K,C) mod 10^d, where d is the desired number of digits
   */
  public async generateOTP(key: string, counter: number = 0, responseLength: number = 8): Promise<string> {
    const hotp = await this.generate(key, counter);
    const otp = hotp % Math.pow(10, responseLength);
    let result = otp.toString();
    // pad leading zero
    while (result.length < responseLength) {
      result = '0' + result;
    }
    return result;
  }

  protected truncate(bytes: Array<number>, truncationOffset: number = 0): number {
    // tslint:disable:no-bitwise
    let offset = bytes[bytes.length - 1] & 0xf;
    if ((0 <= truncationOffset) && (truncationOffset < (bytes.length - 4))) {
      offset = truncationOffset;
    }
    const binary =
      ((bytes[offset] & 0x7f) << 24) |
      ((bytes[offset + 1] & 0xff) << 16) |
      ((bytes[offset + 2] & 0xff) << 8) |
      (bytes[offset + 3] & 0xff);
    return binary;
  }

  /**
   * convert a hex value to a byte array
   *
   */
  protected hexToBytes(hex: string): Array<number> {
    const bytes: Array<number> = [];
    for (let c = 0; c < hex.length; c += 2) {
      bytes.push(parseInt(hex.substr(c, 2), 16));
    }
    return bytes;
  }

  /**
   * convert an integer to a byte array
   *
   */
  protected intToBytes(input: number): ArrayBuffer {
    const bytes: Array<number> = [];
    for (let i = 7; i >= 0; i--) {
      // tslint:disable:no-bitwise
      bytes[i] = input & 0xff;
      input = input >> 8;
      // tslint:enable:no-bitwise
    }
    return new Uint8Array(bytes);
  }
}

async function hmac(key: Uint8Array, data: ArrayBuffer, algorithm = 'SHA-1'): Promise<string> {
  const hmacKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: algorithm }, false, ['sign']);
  const hmacRaw = await crypto.subtle.sign('HMAC', hmacKey, data);
  return buf2hex(hmacRaw);
}

function buf2hex(buf): string {
  return Array.prototype.map.call(new Uint8Array(buf), x => (('00' + x.toString(16)).slice(-2))).join('');
}
