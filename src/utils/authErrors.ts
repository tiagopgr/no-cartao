export const getHumanReadableErrorMessage = (errorMessage: string): string => {
  if (!errorMessage) {
    return 'Ocorreu um erro desconhecido.';
  }

  if (errorMessage.includes('Invalid login credentials')) {
    return 'Credenciais inválidas. Verifique seu email e senha.';
  }
  if (errorMessage.includes('Email already registered')) {
    return 'Este email já está cadastrado. Tente fazer login.';
  }
  if (errorMessage.includes('Password should be at least 6 characters')) {
    return 'A senha deve ter no mínimo 6 caracteres.';
  }
  if (errorMessage.includes('User already registered')) {
    return 'Este usuário já está cadastrado. Tente fazer login.';
  }
  if (errorMessage.includes('Email not confirmed')) {
    return 'Email não confirmado. Verifique sua caixa de entrada.';
  }
  if (errorMessage.includes('Network request failed')) {
    return 'Erro de conexão. Verifique sua internet.';
  }

  // Default message for unhandled errors
  return 'Ocorreu um erro inesperado. Tente novamente.';
};
