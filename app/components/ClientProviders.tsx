// File: /app/components/ClientProviders.tsx v1.7.7
'use client';

import React from 'react';
import { TranslationProvider } from '../locales/TranslationProvider';
import { ConfigProvider } from '../contexts/ConfigContext';

/** 客户端 Provider 集合，供服务端 root layout 包裹页面内容。 */
const ClientProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <TranslationProvider>
      <ConfigProvider>{children}</ConfigProvider>
    </TranslationProvider>
  );
};

export default ClientProviders;
