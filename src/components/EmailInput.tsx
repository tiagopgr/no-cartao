import React from 'react';
import { Input } from './Input';

export const EmailInput = props => {
  return (
    <Input placeholder="Email" {...props} keyboardType="email-address" autoCapitalize="none" />
  );
};
