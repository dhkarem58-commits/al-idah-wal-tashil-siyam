import { InteractiveWidgetType } from '../../types/content';
import { PillarsAndHistoryMotion } from './PillarsAndHistoryMotion';
import { CrescentSightingMotion } from './CrescentSightingMotion';
import { ConditionsMatrixWidget } from './ConditionsMatrixWidget';
import { NiyyahNightMotion } from './NiyyahNightMotion';
import { FastingTimelineWidget } from './FastingTimelineWidget';
import { SunanFastingMotion } from './SunanFastingMotion';
import { TravelExcusesMotion } from './TravelExcusesMotion';
import { NullifiersExplorerWidget } from './NullifiersExplorerWidget';
import { ExpiationFlowWidget } from './ExpiationFlowWidget';
import { QadaShabanMotion } from './QadaShabanMotion';
import { VoluntaryCalendarWidget } from './VoluntaryCalendarWidget';
import { ItikafMosqueMapWidget } from './ItikafMosqueMapWidget';
import { ItikafExitMotion } from './ItikafExitMotion';

interface WidgetRendererProps {
  type: InteractiveWidgetType;
}

export function WidgetRenderer({ type }: WidgetRendererProps) {
  switch (type) {
    case 'pillars-timeline':
      return <PillarsAndHistoryMotion />;
    case 'crescent-sighting':
      return <CrescentSightingMotion />;
    case 'conditions-matrix':
      return <ConditionsMatrixWidget />;
    case 'niyyah-night':
      return <NiyyahNightMotion />;
    case 'fasting-timeline':
      return <FastingTimelineWidget />;
    case 'sunan-fasting':
      return <SunanFastingMotion />;
    case 'travel-excuses':
      return <TravelExcusesMotion />;
    case 'nullifiers-explorer':
      return <NullifiersExplorerWidget />;
    case 'expiation-flow':
      return <ExpiationFlowWidget />;
    case 'qada-shaban':
      return <QadaShabanMotion />;
    case 'voluntary-calendar':
      return <VoluntaryCalendarWidget />;
    case 'itikaf-mosque-map':
      return <ItikafMosqueMapWidget />;
    case 'itikaf-exit-motion':
      return <ItikafExitMotion />;
  }
}
