import { Platform } from "react-native";

export type Ocurrence = 
    | 'Atraso no transporte'
    | 'Problema no trajeto'
    | 'Consulta médica'
    | 'Problemas pessoais'
    | 'Outro';

export const onlyDigits = (value:string) =>
        value.replace(/\D/g, '').slice(0,11);
    export function formatPhone(value: string) {
        const digits = onlyDigits(value);

        if(digits.length <= 2) return digits;
        if(digits.length <=7) {
            return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
        }
        if (digits.length <= 10) {
            return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
        }
        return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
    }

    export function isValidBrazilianPhone(value : string) {
        return [10, 11].includes(onlyDigits(value).length);
    }

    export function buildMessage(
        name: string,
        occurence: Ocurrence,
        note: string
    ) {
        const student = name.trim() || 'Estudante';
        const messages: Record<Ocurrence, string> = {
            'Atraso no transporte': `Olá, sou ${student}, estudante da ETEC.` + 
            'meu trasporte apresentou um imprevisto e poderei chegar atrasado.', 
            'Problema no trajeto': `Olá, sou ${student}, estudante da ETEC.` +
            'Tive um problema durante o trajeto e gostaria de avisar',
            'Consulta médica': `Olá, sou ${student}, estudante da ETEC.` +
            'Nãp irei comparecer a aula hoje, pois estou em consulta médica.',
            'Problemas pessoais': `Olá, sou ${student}, estudante da ETEC.` +
             'Não podere comparecer a aula hoje devido a problemas pessoai.',
            'Outro': `Olá, sou ${student}, estudante da ETEC.` +
            'Gostaria de comunicar uma ocorrência.'
        };

        return messages[occurence] +
            (note.trim() ? `Obsservação: ${note.trim()}` : ''); 
    }

    export function smsUrl(phone: string, message: string) {
        const separator = Platform.OS === 'ios' ? '&' : '?';
        return `sms: ${onlyDigits(phone)}${separator}body=${encodeURIComponent(message)}`
    }