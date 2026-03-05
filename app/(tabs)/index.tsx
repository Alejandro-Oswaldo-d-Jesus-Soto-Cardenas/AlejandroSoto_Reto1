import { useEffect } from 'react';
import { StyleSheet, View, Pressable, Image, Animated } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { router } from 'expo-router';

export default function HomeScreen() {
  // Animación sutil de entrada
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ThemedView style={styles.container}>
      {/* Elemento visual: logo */}
      <Animated.Image
        source={require('@/assets/images/vawLogo.png')} // Tu logo – ahora resalta sobre guinda
        style={[styles.logo, { opacity: fadeAnim }]}
        resizeMode="contain"
      />

      {/* Título de la aplicación */}
      <Animated.View style={{ opacity: fadeAnim, marginBottom: 12 }}>
        <ThemedText type="title" style={styles.title}>
          Vinum AW
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          La Reyna de Lunahuana
        </ThemedText>
      </Animated.View>

      {/* Descripción breve */}
      <ThemedText style={styles.description}>
        Panel de control móvil para gestión interna: monitorea ventas en tiempo real, inventario de vinos y piscos, estadísticas de producción y alertas de stock. Acceso exclusivo para equipo autorizado.
      </ThemedText>

      {/* Botón principal */}
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => {
          router.push('/dashboard'); // Ajusta a tu ruta real
          // Temporal: alert('Accediendo al panel...');
        }}
      >
        <ThemedText style={styles.buttonText}>
          Acceder al Dashboard
        </ThemedText>
      </Pressable>

      {/* Footer de seguridad */}
      <ThemedText style={styles.footer}>
        Sesión segura • Solo personal autorizado
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#702F3D', // Fondo guinda completo – aquí está el cambio principal
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF', // Blanco para contraste alto
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#F0E0E0', // Blanco suave
    textAlign: 'center',
    marginTop: 4,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 26,
    color: '#E0E0E0', // Gris claro legible sobre guinda
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#FFFFFF', // Botón blanco para destacar
    paddingVertical: 16,
    paddingHorizontal: 56,
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: '#702F3D', // Texto guinda en botón blanco
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    fontSize: 12,
    color: '#D0C0C0', // Gris rosado claro
    textAlign: 'center',
  },
});