import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    'next',
    'react',
    'react-dom',
    'next-auth',
    '@auth/prisma-adapter',
    'prisma',
    '@prisma/client',
    'next-intl',
    'sonner',
    'lucide-react',
    'bcryptjs',
    'zod',
    '@hookform/resolvers',
    '@radix-ui/react-slot',
    '@radix-ui/react-label',
    '@radix-ui/react-radio-group',
    '@radix-ui/react-checkbox',
    'class-variance-authority',
    'clsx',
    'tailwind-merge'
  ],
  treeshake: true,
  minify: true,
});
