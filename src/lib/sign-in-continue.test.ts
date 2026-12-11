import { describe, expect, it } from 'vitest';
import { SIGN_IN_CONTINUE_PATH } from './sign-in-continue';

describe('SIGN_IN_CONTINUE_PATH', () => {
  it('points at the continue page of this app', () => {
    expect(SIGN_IN_CONTINUE_PATH).toBe('/sign-in/continue');
  });
});
