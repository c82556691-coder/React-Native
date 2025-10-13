import React, { createContext, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface FeedbackMessage {
  id: string;
  type: 'queja' | 'sugerencia' | 'comentario';
  email: string;
  message: string;
  timestamp: number;
}

interface FeedbackContextType {
  sendFeedback: (type: 'queja' | 'sugerencia' | 'comentario', email: string, message: string) => Promise<boolean>;
  getFeedbackHistory: () => Promise<FeedbackMessage[]>;
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

export const useFeedback = () => {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error('useFeedback debe ser usado dentro de un FeedbackProvider');
  }
  return context;
};

// Simulación de backend - en producción esto sería una API real
const simulateEmailSend = async (feedbackData: FeedbackMessage): Promise<boolean> => {
  try {
    // Simular envío de email
    console.log('📧 Enviando email a: carlosaguilardark22@gmail.com');
    console.log('📝 Asunto: Mensaje de Store');
    console.log('💬 Contenido:', {
      tipo: feedbackData.type,
      email: feedbackData.email,
      mensaje: feedbackData.message,
      fecha: new Date(feedbackData.timestamp).toLocaleString(),
    });

    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 95% de éxito simulado
    return Math.random() > 0.05;
  } catch (error) {
    console.error('Error simulando envío de email:', error);
    return false;
  }
};

export const FeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  
  const sendFeedback = async (
    type: 'queja' | 'sugerencia' | 'comentario',
    email: string,
    message: string
  ): Promise<boolean> => {
    try {
      const feedbackMessage: FeedbackMessage = {
        id: Date.now().toString(),
        type,
        email,
        message,
        timestamp: Date.now(),
      };

      // Guardar localmente
      const existingFeedback = await AsyncStorage.getItem('feedback_history');
      const feedbackHistory: FeedbackMessage[] = existingFeedback 
        ? JSON.parse(existingFeedback) 
        : [];
      
      feedbackHistory.push(feedbackMessage);
      await AsyncStorage.setItem('feedback_history', JSON.stringify(feedbackHistory));

      // Simular envío al backend/email
      const emailSent = await simulateEmailSend(feedbackMessage);
      
      if (emailSent) {
        console.log('✅ Feedback enviado exitosamente');
        return true;
      } else {
        console.log('❌ Error enviando feedback');
        return false;
      }
    } catch (error) {
      console.error('Error enviando feedback:', error);
      return false;
    }
  };

  const getFeedbackHistory = async (): Promise<FeedbackMessage[]> => {
    try {
      const existingFeedback = await AsyncStorage.getItem('feedback_history');
      return existingFeedback ? JSON.parse(existingFeedback) : [];
    } catch (error) {
      console.error('Error obteniendo historial de feedback:', error);
      return [];
    }
  };

  return (
    <FeedbackContext.Provider value={{
      sendFeedback,
      getFeedbackHistory,
    }}>
      {children}
    </FeedbackContext.Provider>
  );
};