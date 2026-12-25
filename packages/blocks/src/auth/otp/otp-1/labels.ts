import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Otp1Labels } from './types'

export const defaultOtp1Labels: Otp1Labels = {
  code: 'Verification code',
  description: (length, destination) =>
    destination
      ? `We sent a ${length}-digit code to ${destination}.`
      : `We sent a ${length}-digit code.`,
  didNotReceive: 'Did not get the code?',
  digit: (position, total) => `Digit ${position} of ${total}`,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  resend: 'Resend code',
  resendIn: (seconds) => `Resend in ${seconds}s`,
  submit: 'Verify',
  title: 'Verify your code',
}
