// File: /app/components/GeneratorFormActions.tsx v1.7.6
'use client';

import React from 'react';
import { Wand2, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Alert, AlertDescription } from '@/app/components/ui/alert';
import { Progress } from '@/app/components/ui/progress';

interface GeneratorFormFeedbackProps {
  t: (key: string) => string;
  apiKeyValid: { valid: boolean; message: string };
  formError: string | null;
}

/** 表单输入区内的 API Key 状态与必填校验提示。 */
export const GeneratorFormFeedback: React.FC<GeneratorFormFeedbackProps> = ({
  t,
  apiKeyValid,
  formError,
}) => {
  return (
    <>
      {!apiKeyValid.valid && (
        <Alert variant="destructive" className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <AlertDescription className="text-destructive">{apiKeyValid.message}</AlertDescription>
        </Alert>
      )}

      {apiKeyValid.valid && (
        <div className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-lg">
          <CheckCircle className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground font-medium">{t('api_key_configured')}</span>
        </div>
      )}

      {formError && (
        <Alert variant="destructive" className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <AlertDescription className="text-destructive">{formError}</AlertDescription>
        </Alert>
      )}
    </>
  );
};

interface GeneratorFormActionsProps {
  t: (key: string) => string;
  isLoading: boolean;
  apiKeyValid: { valid: boolean; message: string };
  canGenerateImages: boolean;
  stageKey: string;
  generatedPages: number;
  totalPages: number;
}

/** 表单底部的提交按钮、无图提示与生成进度条。 */
const GeneratorFormActions: React.FC<GeneratorFormActionsProps> = ({
  t,
  isLoading,
  apiKeyValid,
  canGenerateImages,
  stageKey,
  generatedPages,
  totalPages,
}) => {
  return (
    <>
      <Button
        type="submit"
        disabled={isLoading || !apiKeyValid.valid || !canGenerateImages}
        className="w-full h-12 text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm transition-colors"
        size="lg"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t(stageKey)}</span>
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4 transition-transform duration-200 group-hover/button:rotate-[20deg]" data-icon="inline-start" />
            {t('generate_book_button')}
          </>
        )}
      </Button>

      {!canGenerateImages && (
        <div className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-lg">
          <AlertCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <span className="text-sm text-muted-foreground font-medium">{t('engine_no_image_support')}</span>
        </div>
      )}

      {isLoading && (
        <Progress value={totalPages > 0 ? (generatedPages / totalPages) * 100 : 0} className="h-1" />
      )}
    </>
  );
};

export default GeneratorFormActions;
