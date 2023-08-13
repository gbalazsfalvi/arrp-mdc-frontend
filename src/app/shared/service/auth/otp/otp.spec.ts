import { OtpParam } from '../auth.service';
import { HmacSha1HotpGenerator } from './hmac-sha1-hotp-generator';


// to run only this test, replace describe with fdescribe and run ng test in root
describe('OtpService', () => {
  const generator = new HmacSha1HotpGenerator();
  it('should generate the same otp as the java code', async () => {
    // const service: OtpService = TestBed.get(OtpService);
    const param1: OtpParam = {
      otpKey: '00000000',
      otpCounter: 0
    };
    const otp = await generator.generateOTP(param1.otpKey, param1.otpCounter);
    // 0 - 76650928
    expect(+otp).toEqual(76650928);
  });
});
