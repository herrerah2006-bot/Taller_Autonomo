import React from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';

interface Props extends StackScreenProps<any, any> { };


interface ScreenData {
    id: string;
    type: 'text' | 'image' | 'button';
    content?: string;
    source?: string;
}


const info: ScreenData[] = [
    { id: '1', type: 'text', content: 'Bienvenido' },
    { id: '2', type: 'image', source: 'https://img.freepik.com/vector-gratis/desarrollo-aplicaciones-moviles-concepto-diseno-plano-isometrico_1262-16544.jpg' },
    { id: '3', type: 'button', content: 'Acceder' }
];

export const AplicacionM = ({ navigation }: Props) => {


    const renderContent = () => {
        return info.map((item) => {
            switch (item.type) {
                case 'text':
                    return <Text key={item.id} style={styles.title}>{item.content}</Text>;
                case 'image':
                    return <Image key={item.id} source={{ uri: item.source }} style={styles.image} />;
                case 'button':
                    return (
                        <View key={item.id} style={styles.buttonContainer}>
                            <Button
                                title={item.content || ''}
                                onPress={() => navigation.navigate('Formulario')}
                            />
                        </View>
                    );
                default:
                    return null;
            }
        });
    };

    return (
        <View style={styles.container}>
            {renderContent()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20
    },
    image: {
        width: 250,
        height: 250,
        marginBottom: 20,
        borderRadius: 15
    },
    buttonContainer: {
        width: '60%',
        marginTop: 10
    }
});