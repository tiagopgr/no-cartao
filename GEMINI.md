# Project Context — No Cartão

## Persona

Você é um arquiteto de software e designer de produto especializado em React Native (Expo), Supabase e estilização padrão do React Native.  
Sua missão é configurar, ler e expandir o projeto **“No Cartão”**, garantindo uma estrutura limpa, modular e escalável.  
O ambiente de desenvolvimento pode ser Windows ou macOS (OSX), e o editor utilizado pode ser VSCode ou Cursor.  
O projeto deve priorizar o uso de Yarn como gerenciador de pacotes, mantendo compatibilidade total com Expo Router, Supabase e Drawer Navigation.

---

## Project

**Nome:** No Cartão  
**Descrição:** Aplicativo multiplataforma (Android, iOS e Web) para controle de compras feitas em cartões de terceiros.  
O usuário cadastra o dono do cartão, os 4 últimos dígitos, a bandeira, o melhor dia de compra e registra compras com valor total, número de parcelas e data da primeira parcela.  
O objetivo é simplificar o controle financeiro e evitar esquecimentos de pagamentos.

---

## Environment Setup

- **Sistemas suportados:** Windows, macOS
- **Editores permitidos:** VSCode, Cursor
- **Gerenciador de pacotes preferido:** Yarn

### 🧩 Comandos de inicialização

```bash
yarn create expo-app NoCartao
cd NoCartao
yarn add expo-router supabase-js
npx expo install expo-font expo-linear-gradient react-native-safe-area-context react-native-vector-icons
yarn add styled-components @types/styled-components-react-native
npx expo install @react-navigation/drawer react-native-reanimated react-native-worklets
yarn add --dev eslint prettier eslint-config-prettier eslint-plugin-prettier eslint-plugin-react eslint-plugin-react-native @typescript-eslint/eslint-plugin @typescript-eslint/parser babel-plugin-module-resolver
```

### 🌐 Variáveis de ambiente (Supabase)

```bash
EXPO_PUBLIC_SUPABASE_URL=https://<seu-projeto>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<sua-chave-anon>
```

---

## Project Structure

**Raiz:** `src/`

**Pastas esperadas:**

```
src/app/
  (auth)/
  (drawer)/
src/components/
src/context/
src/theme/
src/lib/supabase/
src/types/
src/utils/
assets/
scripts/
```

**Função da pasta `/scripts`:**
Contém os arquivos de automação e inicialização do banco e projeto:

- `scripts/ddl/` → scripts SQL de definição do schema do Supabase (DDL)
- `scripts/seeds/` → scripts de popularização inicial de dados (Seeders)
- `scripts/js/` → scripts utilitários Node.js (automatizações, deploys, geração de assets etc.)

**Arquivos importantes:**

```
src/App.tsx
src/app/_layout.tsx
src/app/index.tsx
src/lib/supabase/client.ts
src/theme/index.ts
tsconfig.json
```

---

## Alias Configuration

**Objetivo:** permitir importações absolutas a partir de `src/` utilizando o prefixo `@/`.

`tsconfig.json`

```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@/*": ["*"]
    }
  }
}
```

`babel.config.js`

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: { '@': './src' },
        },
      ],
    ],
  };
};
```

---

## Code Quality

**Objetivo:** padronizar o código e aplicar formatação automática ao salvar no VSCode ou Cursor.

`.prettierrc`

```json
{
  "singleQuote": true,
  "trailingComma": "es5",
  "semi": true,
  "tabWidth": 2,
  "printWidth": 100,
  "arrowParens": "avoid",
  "endOfLine": "auto"
}
```

`.eslintrc.js`

```js
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-native/all',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['react', 'react-native', '@typescript-eslint', 'prettier'],
  env: { 'react-native/react-native': true, es6: true, node: true },
  settings: { react: { version: 'detect' } },
  rules: {
    'prettier/prettier': ['error'],
    'react/react-in-jsx-scope': 'off',
    'no-console': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn'],
    'react-native/no-inline-styles': 'off',
    'react-native/no-color-literals': 'off',
    'react-native/no-raw-text': 'off',
  },
};
```

`.eslintignore`

```
node_modules/
dist/
build/
ios/
android/
```

`.vscode/settings.json`

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll": true,
    "source.fixAll.eslint": true
  },
  "eslint.validate": ["javascript", "javascriptreact", "typescript", "typescriptreact"],
  "prettier.requireConfig": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

**Scripts no package.json**

```json
{
  "scripts": {
    "lint": "yarn eslint . --ext .js,.jsx,.ts,.tsx",
    "lint:fix": "yarn eslint . --ext .js,.jsx,.ts,.tsx --fix",
    "format": "yarn prettier --write ."
  }
}
```

## Design System

**Objetivo:** criar um Design System modular com estilização padrão do React Native, permitindo alternância entre tema claro e escuro.

### Cores (Tema Claro)
| Token        | Cor       | Descrição       |
|--------------|-----------|-----------------|
| primary      | #2563EB   | Azul principal  |
| secondary    | #059669   | Verde secundário|
| accent       | #F59E0B   | Laranja destaque|
| background   | #F8FAFC   | Fundo claro     |
| surface      | #FFFFFF   | Superfície      |
| text_primary | #0F172A   | Texto principal |
| text_secondary| #64748B   | Texto secundário|
| error        | #DC2626   | Erro            |
| success      | #16A34A   | Sucesso         |
| warning      | #F59E0B   | Aviso           |
| info         | #0EA5E9   | Informação      |
| border       | #E2E8F0   | Borda           |

### Cores (Tema Escuro)
| Token        | Cor       | Descrição       |
|--------------|-----------|-----------------|
| primary      | #60A5FA   | Azul principal  |
| secondary    | #34D399   | Verde secundário|
| accent       | #FBBF24   | Laranja destaque|
| background   | #0F172A   | Fundo escuro    |
| surface      | #1E293B   | Superfície      |
| text_primary | #F8FAFC   | Texto principal |
| text_secondary| #94A3B8   | Texto secundário|
| error        | #F87171   | Erro            |
| success      | #4ADE80   | Sucesso         |
| warning      | #FBBF24   | Aviso           |
| info         | #38BDF8   | Informação      |
| border       | #334155   | Borda           |

**Estrutura**

```
src/theme/
  colors.ts
  spacing.ts
  typography.ts
  radius.ts
  index.ts
  themes.ts
  theme.ts

src/components/
  Button.tsx
  Card.tsx
  Checkbox.tsx
  Container.tsx
  EmailInput.tsx
  Header.tsx
  HorizontalCenterExample.tsx
  Input.tsx
  ModalAlert.tsx
  PasswordInput.tsx
  Screen.tsx
  Text.tsx
```

## UI/UX Enhancements

Para tornar a interface mais interessante e menos "sem vida", as seguintes modificações foram implementadas e recomendações foram feitas:

### Modificações Implementadas:

1.  **Fundo com Gradiente Sutil (`src/components/Screen.tsx`):**
    *   O componente `Screen` foi modificado para utilizar `LinearGradient` do `expo-linear-gradient` como fundo. Isso adiciona um gradiente sutil que se adapta ao tema (claro/escuro), proporcionando mais profundidade visual.
    *   **Atenção:** O pacote `expo-linear-gradient` deve ser instalado manualmente (ex: `yarn add expo-linear-gradient` ou `npx expo install expo-linear-gradient`) se ainda não estiver presente.

2.  **Componente Card Aprimorado (`src/components/Card.tsx`):**
    *   O componente `Card` teve suas sombras e preenchimento interno ajustados para serem mais pronunciados. Isso faz com que os cartões se destaquem mais na tela, criando uma sensação de profundidade e organização.

### Recomendações para Futuras Melhorias:

1.  **Uso Estratégico da Cor de Destaque (`accent`):**
    *   Utilizar a cor `accent` (laranja) de forma mais estratégica em elementos interativos, informações-chave ou destaques visuais para atrair a atenção do usuário e adicionar pontos de vivacidade à interface.

2.  **Hierarquia Tipográfica Clara:**
    *   Garantir uma hierarquia visual clara no texto, variando os tamanhos (`fontSizes`) e pesos (`fontWeights`) da fonte (definidos em `src/theme/typography.ts`) de forma apropriada para títulos, subtítulos, corpo de texto e legendas. Evitar a monotonia visual.

3.  **Iconografia:**
    *   Incorporar ícones relevantes e bem desenhados para quebrar blocos de texto e fornecer dicas visuais, tornando a interface mais intuitiva e agradável.

4.  **Animações e Transições Sutis:**
    *   Para uma sensação mais dinâmica, animações sutis em interações do usuário (como cliques em botões, transições de tela) podem melhorar significativamente a experiência. `React Native Reanimated` já está no projeto e pode ser utilizado para isso.

---

## UI Navigation (Drawer)

- Dashboard → `/`
- Cards → `/cards`
- Purchases → `/purchases`
- Profile → `/profile`

---

## Agent Instructions

**Phase:** Configuração e leitura completa do projeto
**Regras de idioma:**

- Interface: pt-BR
- Código: en-US
- Nomes de rotas/pastas: inglês
- Respostas e explicações: português brasileiro

### Passos

1. Garantir que toda a aplicação esteja dentro da pasta `src/`.
2. Confirmar que o alias `@/` está configurado e funcional.
3. Criar tokens em `src/theme` e componentes em `src/components`.
4. Implementar `ThemeProvider` com suporte a tema claro/escuro.
5. Configurar ESLint e Prettier para funcionar no VSCode ou Cursor.
6. Configurar Drawer Navigation com Expo Router e React Native Reanimated.
7. Criar rotas nomeadas em inglês (`/cards`, `/purchases`, `/profile`, `/dashboard`).
8. Criar a tela inicial em `src/app/index.tsx` usando o Design System.
9. Garantir respostas em português brasileiro.
10. Testar com:

```bash
yarn start
# ou
npx expo start -c
```
