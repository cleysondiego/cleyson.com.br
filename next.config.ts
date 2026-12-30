import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Evita que o `next dev` gere um AGENTS.md na raiz do repositório. São duas
  // opções porque cada uma controla um bloco do arquivo.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
