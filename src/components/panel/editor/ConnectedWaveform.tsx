import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';
import Waveform from './Waveform';
import { Adjustments } from '../../../utils/adjustments';
import { useEditorStore } from '../../../store/useEditorStore';

interface ConnectedWaveformProps {
  setDisplayMode(mode: string): void;
  setAdjustments(value: (prev: Adjustments) => Adjustments): void;
  theme?: string;
}

export default function ConnectedWaveform({ setDisplayMode, setAdjustments, theme }: ConnectedWaveformProps) {
  const { hasWaveform, hasHistogram, activeWaveformChannel, showClipping, showFocusPeaking } = useEditorStore(
    useShallow((state) => ({
      hasWaveform: !!state.waveform,
      hasHistogram: !!state.histogram?.red,
      activeWaveformChannel: state.activeWaveformChannel,
      showClipping: state.adjustments.showClipping || false,
      showFocusPeaking: state.showFocusPeaking,
    })),
  );

  const onToggleClipping = useCallback(() => {
    setAdjustments((prev: Adjustments) => ({
      ...prev,
      showClipping: !prev.showClipping,
    }));
  }, [setAdjustments]);

  const onToggleFocusPeaking = useCallback(() => {
    useEditorStore.getState().setEditor((state) => ({ showFocusPeaking: !state.showFocusPeaking }));
  }, []);

  return (
    <Waveform
      hasWaveform={hasWaveform}
      hasHistogram={hasHistogram}
      displayMode={activeWaveformChannel || 'luma'}
      setDisplayMode={setDisplayMode}
      showClipping={showClipping}
      onToggleClipping={onToggleClipping}
      showFocusPeaking={showFocusPeaking}
      onToggleFocusPeaking={onToggleFocusPeaking}
      theme={theme}
    />
  );
}
