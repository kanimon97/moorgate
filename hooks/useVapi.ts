import { useEffect, useState, useRef, useCallback } from 'react';
import Vapi from '@vapi-ai/web';
import { VAPI_PUBLIC_KEY, VAPI_ASSISTANT_ID } from '../constants';
import { CallStatus } from '../types';

export type ConversationState = 'inactive' | 'thinking' | 'listening' | 'talking';

export const useVapi = () => {
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [callStatus, setCallStatus] = useState<CallStatus['status']>('inactive');
  const [conversationState, setConversationState] = useState<ConversationState>('inactive');
  
  const vapiRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Vapi SDK once
    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    // Event Listeners
    vapi.on('call-start', () => {
      setCallStatus('active');
      setConversationState('listening');
    });

    vapi.on('call-end', () => {
      setCallStatus('inactive');
      setConversationState('inactive');
      setVolumeLevel(0);
    });

    vapi.on('speech-start', () => {
      setConversationState('listening');
    });

    vapi.on('speech-end', () => {
      setConversationState('thinking');
    });

    vapi.on('volume-level', (level: number) => {
      setVolumeLevel(level);
    });

    vapi.on('message', (message: any) => {
      if (message.type === 'speech-update') {
        if (message.role === 'assistant') {
          setConversationState(message.status === 'started' ? 'talking' : 'listening');
        }
      }
    });

    vapi.on('error', (e: any) => {
      // Ignore normal call end
      if (e.type === 'daily-error' && e.error?.message?.type === 'ejected') {
        return;
      }
      
      console.error('Vapi Error:', e);
      setCallStatus('error');
      setConversationState('inactive');
    });

    // Cleanup
    return () => {
      vapi.stop();
    };
  }, []);

  const toggleCall = useCallback(async () => {
    if (callStatus === 'active' || callStatus === 'loading') {
      vapiRef.current?.stop();
      setCallStatus('inactive');
      setConversationState('inactive');
    } else {
      setCallStatus('loading');
      setConversationState('thinking');
      
      try {
        // Start call with assistant ID - fastest connection method
        await vapiRef.current?.start(VAPI_ASSISTANT_ID);
      } catch (err: any) {
        console.error("Failed to start call", err);
        setCallStatus('error');
        setConversationState('inactive');
      }
    }
  }, [callStatus]);

  return {
    volumeLevel,
    callStatus,
    conversationState,
    toggleCall,
  };
};
