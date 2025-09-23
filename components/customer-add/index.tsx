import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, Alert, } from 'react-native';
import { styles } from "./style";
import { CustomerType } from "@/types/customer";
import { CustomText } from '../custom-text';
import { COLORS } from '@/theme/colors';

interface Props {
    isVisible: boolean;
    onClose: () => void;
    onSave: (customer: CustomerType) => void;
    customerToEdit?: CustomerType | null;
}

export function CustomerModal({ isVisible, onClose, onSave, customerToEdit }: Props) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState<string | undefined>(undefined);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (customerToEdit) {
            // Modo de edição: preenche os campos com os dados existentes
            setName(customerToEdit.name);
            setPhone(customerToEdit.phone);
            setIsEditing(true);
        } else {
            // Modo de criação: limpa os campos
            setName('');
            setPhone('');
            setIsEditing(false);
        }
    }, [customerToEdit, isVisible]);

    const handleSave = () => {
        if (!name) {
            Alert.alert('Erro', 'Nome obrigatório.');
            return;
        }

        const newOrUpdatedCustomer: CustomerType = {
            id: customerToEdit?.id,
            name,
            phone,
        };
        onSave(newOrUpdatedCustomer);
        onClose(); // Fecha o modal após salvar
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}>
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <CustomText
                        content={isEditing ? 'Editar Cliente' : 'Novo Cliente'}
                        color={COLORS.primary[300]}
                        size={24}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Nome"
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor={COLORS.details.blue}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Telefone"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                        placeholderTextColor={COLORS.details.blue}
                    />

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={[styles.button, styles.buttonClose]}
                            onPress={onClose}>
                            <Text style={styles.textStyle}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.button, styles.buttonSave]}
                            onPress={handleSave}>
                            <Text style={styles.textStyle}>Salvar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

