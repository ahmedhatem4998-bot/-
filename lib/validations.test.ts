import { describe, it, expect } from 'vitest';
import { addGroupSchema, addStudentSchema, paymentSchema } from './validations';

describe('Validations', () => {
  it('validates addGroupSchema correctly', () => {
    const valid = addGroupSchema.safeParse({ name: 'Group A', time: '10:00' });
    expect(valid.success).toBe(true);
    
    const invalid = addGroupSchema.safeParse({ name: '', time: '10:00' });
    expect(invalid.success).toBe(false);
  });

  it('validates paymentSchema correctly', () => {
    const valid = paymentSchema.safeParse({
      studentId: '123',
      groupId: '456',
      amount: 100,
      date: '2023-10-01'
    });
    expect(valid.success).toBe(true);

    const invalid = paymentSchema.safeParse({
      studentId: '123',
      groupId: '456',
      amount: -10, // Invalid
      date: '2023-10-01'
    });
    expect(invalid.success).toBe(false);
  });
});
