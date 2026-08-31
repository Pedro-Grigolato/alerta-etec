import React, { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { ChoiceChip } from './src/components/ChoiceChip';
import {
  buildMessage,
  formatPhone,
  isValidBrazilianPhone,
  Occurrence,
  onlyDigits,
  smsUrl
} from './src/utils/contact';

const OCURRENCES: Occurrence[] = [
  'Atraso no transporte',
  'Problema no trajeto',
  'Consulta médica',
  'Problemas pessoais',
  'Outro',
];

export default function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occurrence, setOccurrence] = 
    useState<Occurrence>('Atraso no transporte');
  const [note, setNote] = useState('');

  const message = useMemo(
    () => buildMessage(name, occurrence, note),
    [name, occurrence, note],
  );

  function validate() {
    if (name.trim().length < 2) {
      Alert.alert('Revise o nome', 'Informe o nome do estudante.');
      return false;
    }

    if (!isValidBrazilianPhone(phone)) {
      Alert.alert('Revise o telefone',
        'Informe um telefone com DDD e 10 ou 11 dígitos.');
      return false;
    }

    return true;
  }

  function confirmSms() {
    if (!validate()) return;

    Alert.alert(
      'Preparar SMS?',
      'Revise o destinatário e confirme o envio no aplicativo de mensagens.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Abrir mensagens',
          onPress: async () => {
            try {
              await Linking.openURL(smsUrl(phone, message));
            } catch {
              Alert.alert('SMS indisponível');
            }
          }
        }
      ]
    )
  }

  function confirmCall() {
    if (!validate()) return;

    Alert.alert(
      'Abrir discador?',
      `O número ${formatPhone(phone)} será preparado.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Abrir discador',
          onPress: () => Linking.openURL(`tel:${onlyDigits(phone)}`)
        }
      ]
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style='light' />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <View style={styles.brandRow}>
            <Text style={styles.logo}>AE</Text>
            <Text style={styles.brand}>ALERTA ETEC</Text>
          </View>
          <Text style={styles.title}>
            Comunique um imprevisto com clareza.
          </Text>
          <Text style={styles.subtitle}>
            Prepare uma mensagem ou abra o discador.
            Você sempre confirma a ação.
          </Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.heading}>Dados para contato</Text>
          
          <Text style={styles.label}>Nome do estudante</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder='Ex.: José Antonio'
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            value={formatPhone(phone)}
            onChangeText={(value) => setPhone(onlyDigits(value))}
            keyboardType='phone-pad'
            placeholder='(14) 99999-9999'
          />
          
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});