import { useEffect } from 'react';

import VoiceLeadsLanding from '@/components/leads/voice/voice-landing';

export default function Leads() {
  useEffect(() => {
    document.title = 'TechJumper | Leads';
  }, []);

  return <VoiceLeadsLanding />;
}
