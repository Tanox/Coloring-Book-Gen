// File: /app/components/GeneratorForm.tsx v1.7.6
'use client';

import React, { useState, useEffect } from 'react';
import { User, Type, Layout, Palette as PaletteIcon } from 'lucide-react';
import { useTranslation } from '../locales/TranslationProvider';
import { useConfig } from '../contexts/ConfigContext';
import { getStageKey, buildArtStyleOptions, validateGeneratorForm } from './generatorFormHelpers';
import { FormInputField, FormSelectField } from './FormFields';
import { validateApiKey, getEngineCapabilities } from '../services/ai/config';
import { AiEngine, ImageResolution, ImageAspectRatio, ArtStyle, Language } from '../types';
import { Checkbox } from '@/app/components/ui/checkbox';
import GeneratorFormActions, { GeneratorFormFeedback } from './GeneratorFormActions';
import { getRandomTheme, INSPIRE_EVENT } from '../lib/inspire';

interface GeneratorFormProps {
  onGenerate: (config: { theme: string; name: string; resolution: ImageResolution; aspectRatio: ImageAspectRatio; artStyle: ArtStyle; storyMode: boolean; aiEngine: AiEngine }) => void;
  isLoading: boolean;
  lang: Language;
  generatedPages?: number;
  totalPages?: number;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, isLoading, lang, generatedPages = 0, totalPages = 5 }) => {
  const { t } = useTranslation();
  const config = useConfig();
  const { keyVersion } = config;
  
  const [theme, setTheme] = useState('');
  const [name, setName] = useState('');
  const [resolution, setResolution] = useState<ImageResolution>(config.resolution);
  const [aspectRatio, setAspectRatio] = useState<ImageAspectRatio>(config.aspectRatio);
  const [artStyle, setArtStyle] = useState<ArtStyle>(config.artStyle);
  const [storyMode, setStoryMode] = useState(config.storyMode);
  const [aiEngine, setAiEngine] = useState<AiEngine>(config.aiEngine);
  const [apiKeyValid, setApiKeyValid] = useState<{ valid: boolean; message: string }>({ valid: true, message: '' });

  useEffect(() => {
    const validation = validateApiKey(aiEngine);
    setApiKeyValid(validation);
  }, [aiEngine, keyVersion]);

  const capabilities = getEngineCapabilities(config.aiEngine);

  useEffect(() => {
    if (!capabilities.canGenerateImages) {
      setStoryMode(false);
    }
  }, [aiEngine]);

  useEffect(() => {
    setResolution(config.resolution);
    setAspectRatio(config.aspectRatio);
    setArtStyle(config.artStyle);
    setStoryMode(config.storyMode);
    setAiEngine(config.aiEngine);
  }, [config.resolution, config.aspectRatio, config.artStyle, config.storyMode, config.aiEngine]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateGeneratorForm(theme, name, t)) return;

    if (!apiKeyValid.valid) {
      return;
    }
    
    const capabilities = getEngineCapabilities(aiEngine);
    if (!capabilities.canGenerateImages) {
      return;
    }
    
    const shouldIncludeStory = storyMode && capabilities.canGenerateStories;
    onGenerate({ theme, name, resolution, aspectRatio, artStyle, storyMode: shouldIncludeStory, aiEngine });
  };

  useEffect(() => {
    const handler = () => {
      const idea = getRandomTheme();
      setTheme(idea);
      setTimeout(() => document.getElementById('theme')?.focus(), 50);
    };
    window.addEventListener(INSPIRE_EVENT, handler);
    return () => window.removeEventListener(INSPIRE_EVENT, handler);
  }, []);

  const stageKey = getStageKey(generatedPages, totalPages);

  const artStyleOptions = buildArtStyleOptions(t);

  return (
    <form id="generator-form" onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <FormInputField
          id="theme"
          icon={Type}
          label={t('form_theme_label')}
          placeholder={t('form_theme_placeholder')}
          value={theme}
          onChange={setTheme}
        />

        <FormInputField
          id="name"
          icon={User}
          label={t('form_name_label')}
          placeholder={t('form_name_placeholder')}
          value={name}
          onChange={setName}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormSelectField
            id="artStyle"
            icon={PaletteIcon}
            label={t('form_difficulty_label')}
            value={artStyle}
            onChange={(val) => setArtStyle(val as ArtStyle)}
            options={artStyleOptions}
          />

          <FormSelectField
            id="aspectRatio"
            icon={Layout}
            label={t('form_layout_label')}
            value={aspectRatio}
            onChange={(val) => setAspectRatio(val as ImageAspectRatio)}
            options={Object.values(ImageAspectRatio).map(r => ({ value: r, label: r }))}
          />
        </div>

        <div className="flex items-center gap-3 p-4 bg-muted/50 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors" onClick={() => setStoryMode(!storyMode)}>
          <Checkbox
            id="storyMode"
            checked={storyMode}
            onCheckedChange={(e) => setStoryMode(e as boolean)}
            className="cursor-pointer"
          />
          <label htmlFor="storyMode" className="text-sm font-medium text-foreground cursor-pointer select-none flex-1">
            {t('form_include_story')}
          </label>
        </div>

        <GeneratorFormFeedback
          t={t}
          apiKeyValid={apiKeyValid}
          formError={validateGeneratorForm(theme, name, t)}
        />
      </div>

      <GeneratorFormActions
        t={t}
        isLoading={isLoading}
        apiKeyValid={apiKeyValid}
        canGenerateImages={capabilities.canGenerateImages}
        stageKey={stageKey}
        generatedPages={generatedPages}
        totalPages={totalPages}
      />
    </form>
  );
};

export default GeneratorForm;
