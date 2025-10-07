import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { SafeAreaView } from 'react-native-safe-area-context'

const COLOR_PRINCIPAL="#e57373"
const COLOR_PRINCIPAL_ACENTUADO ="#C62828"
const COLOR_NEUTRO= "#fdecec"
const FONDO_GLOBAL = "#fff5f5"
const TEXTO_PRINCIPAL ="#2e2d2d"
const BOTON_ACTIVO = "#f2c94c"
const BOTON_PAGO = "#d32f2f"

export default function App() {
  return (
    <>
    {
      Platform.OS === 'web' ?
      (
        <ScrollView style={styles.container}>
          {getContenido()}
        </ScrollView>
      ):
      (
        <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
          <ScrollView>
            {getContenido()}
          </ScrollView>
        </SafeAreaView>
      )
    }
    </>
  )
}

function getContenido() {
  return (
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Hola, Hermenegildo</Text>
          <Image
            source={require('./assets/avatar.png')}
            style={styles.avatar}
            contentFit="cover"
          />
        </View>

        {/* Artículo Seleccionado */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Artículo Seleccionado</Text>

          <View style={styles.productCard}>
            <Image
              source={require('./assets/movil.jpg')}
              style={styles.productImage}
              contentFit="cover"
            />

            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>Smarthphone Samsung 5G</Text>

              <View style={styles.productDetails}>
                <View style={styles.detailRow}>
                  <FontAwesome name="check-circle" size={18} color={TEXTO_PRINCIPAL} />
                  <Text style={styles.detailText}>Precio: 100€</Text>
                </View>
                <View style={styles.detailRow}>
                  <FontAwesome name="check-circle" size={18} color={TEXTO_PRINCIPAL} />
                  <Text style={styles.detailText}>Snapdragon 8 Elite</Text>
                </View>
                <View style={styles.detailRow}>
                  <FontAwesome name="check-circle" size={18} color={TEXTO_PRINCIPAL} />
                  <Text style={styles.detailText}>16GB Ram</Text>
                </View>
              </View>

              <View style={styles.modelButtons}>
                <Pressable
                  style={({pressed}) => pressed ? styles.modelButtonPressed : styles.modelButton}
                  onPress={() => console.log('Básico seleccionado')}
                >
                  <Text style={styles.modelButtonText}>Básico</Text>
                </Pressable>
                <Pressable
                  style={({pressed}) => pressed ? styles.modelButtonPressed : styles.modelButton}
                  onPress={() => console.log('Medio seleccionado')}
                >
                  <Text style={styles.modelButtonText}>Medio</Text>
                </Pressable>
                <Pressable
                  style={({pressed}) => pressed ? styles.modelButtonPressed : styles.modelButtonActive}
                  onPress={() => console.log('Ultra seleccionado')}
                >
                  <Text style={styles.modelButtonText}>Ultra</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* Selecciona Proveedor */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Selecciona Proveedor</Text>

          <View style={styles.providerGrid}>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButton}
              onPress={() => console.log('Amazon seleccionado')}
            >
              <Text style={styles.providerText}>Amazon</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButtonActive}
              onPress={() => console.log('JD seleccionado')}
            >
              <Text style={styles.providerText}>JD</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButton}
              onPress={() => console.log('Mediamarkt seleccionado')}
            >
              <Text style={styles.providerText}>Mediamarkt</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButton}
              onPress={() => console.log('Ali Express seleccionado')}
            >
              <Text style={styles.providerText}>Ali Express</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButton}
              onPress={() => console.log('eBay seleccionado')}
            >
              <Text style={styles.providerText}>eBay</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => pressed ? styles.providerButtonPressed : styles.providerButton}
              onPress={() => console.log('PC Comp seleccionado')}
            >
              <Text style={styles.providerText}>PC Comp</Text>
            </Pressable>
          </View>
        </View>

        {/* Selecciona Método de Pago */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Selecciona Método de Pago</Text>

          <View style={styles.paymentButtons}>
            <Pressable
              style={({pressed}) => pressed ? styles.paymentButtonPressed : styles.paymentButtonActive}
              onPress={() => console.log('Tarjeta seleccionada')}
            >
              <FontAwesome name="credit-card" size={40} color="#fff" />
              <Text style={styles.paymentButtonText}>Tarjeta</Text>
            </Pressable>

            <Pressable
              style={({pressed}) => pressed ? styles.paymentButtonPressed : styles.paymentButton}
              onPress={() => console.log('Paypal seleccionado')}
            >
              <FontAwesome name="cc-paypal" size={40} color="#fff" />
              <Text style={styles.paymentButtonText}>Paypal</Text>
            </Pressable>
          </View>
        </View>

        {/* Botón Realizar Pago */}
        <Pressable
          style={({pressed}) => pressed ? styles.payButtonPressed : styles.payButton}
          onPress={() => console.log('Realizar Pago pulsado')}
        >
          <Text style={styles.payButtonText}>Realizar Pago</Text>
        </Pressable>
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FONDO_GLOBAL,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: TEXTO_PRINCIPAL,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#ffffff',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXTO_PRINCIPAL,
    marginBottom: 12,
  },
  productCard: {
    flexDirection: 'row',
    gap: 15,
  },
  productImage: {
    width: 150,
    height: 190,
    borderRadius: 15,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: TEXTO_PRINCIPAL,
    marginBottom: 8,
  },
  productDetails: {
    gap: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: TEXTO_PRINCIPAL,
  },
  modelButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  modelButton: {
    flex: 1,
    backgroundColor: COLOR_PRINCIPAL,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  modelButtonActive: {
    flex: 1,
    backgroundColor: COLOR_PRINCIPAL_ACENTUADO,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  modelButtonPressed: {
    flex: 1,
    backgroundColor: COLOR_PRINCIPAL_ACENTUADO,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
    transform: [{ scale: 0.97 }],
  },
  modelButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  providerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  providerButton: {
    width: '30.5%',
    backgroundColor: COLOR_NEUTRO,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerButtonActive: {
    width: '30.5%',
    backgroundColor: BOTON_ACTIVO,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerButtonPressed: {
    width: '30.5%',
    backgroundColor: BOTON_ACTIVO,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ scale: 0.97 }],
  },
  providerText: {
    fontSize: 15,
    color: TEXTO_PRINCIPAL,
    fontWeight: '500',
  },
  paymentButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  paymentButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: COLOR_PRINCIPAL,
  },
  paymentButtonActive: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: BOTON_PAGO,
  },
  paymentButtonPressed: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: BOTON_PAGO,
    transform: [{ scale: 0.97 }],
  },
  paymentButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
  },
  payButton: {
    backgroundColor: BOTON_PAGO,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  payButtonPressed: {
    backgroundColor: COLOR_PRINCIPAL_ACENTUADO,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 30,
    transform: [{ scale: 0.97 }],
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
  },
})