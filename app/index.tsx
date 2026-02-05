import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Alert
} from 'react-native';

export default function Home() {
  const [busca, setBusca] = useState('');

  const realizarBusca = () => {
    Alert.alert("Busca", `Procurando por: ${busca}`);
  };

  return (
    <View style={Styles.container}>
      <View style={Styles.header}>
        <View style={Styles.navContainer}>
          <Text style={Styles.navText}>Início</Text>
          <Text style={Styles.navText}>Notícias</Text>
          <Text style={Styles.navText}>Contato</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={Styles.body}>
        <Text style={Styles.title}>Bem-vindo a ImpactoNews!</Text>

        <View style={Styles.searchBox}>
          <TextInput
            style={Styles.searchText}
            placeholder="O que você procura?"
            value={busca}
            onChangeText={setBusca}
          />
          <TouchableOpacity onPress={realizarBusca} style={Styles.searchBtn}>
            <Text style={Styles.searchBtnText}>BUSCAR</Text>
          </TouchableOpacity>
        </View>

        <View style={Styles.spacer} />

        <View style={Styles.hero}>
          <ImageBackground
            source={require('../assets/imagens/o_reencontro.png')}
            style={Styles.heroImage}
            imageStyle={Styles.heroImageStyle}
          >
            <View style={Styles.heroOverlay}>
              <Text style={Styles.heroTitle}>
                O comovente reencontro de casal separado por 40 anos
              </Text>
              <TouchableOpacity style={Styles.heroCta}>
                <Text style={Styles.heroCtaText}>Leia a Notícia Completa</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        <View style={Styles.outrasNoticias}>
          <View style={Styles.card}>
            <ImageBackground
              source={require('../assets/imagens/cop30.png')}
              style={Styles.heroImage}
              imageStyle={Styles.heroImageStyle}
            >
              <View style={Styles.heroOverlay}>
                <Text style={Styles.heroTitle}>
                  COP30: Líderes mundiais discutem ações urgentes para o clima
                </Text>
                <TouchableOpacity style={Styles.heroCta}>
                  <Text style={Styles.heroCtaText}>Leia a Notícia Completa</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>

          <View style={Styles.card}>
            <ImageBackground
              source={require('../assets/imagens/dose-unica.jpg')}
              style={Styles.heroImage}
              imageStyle={Styles.heroImageStyle}
            >
              <View style={Styles.heroOverlay}>
                <Text style={Styles.heroTitle}>
                  Vacina da dengue agora em dose única é aprovada e promete maior proteção
                </Text>
                <TouchableOpacity style={Styles.heroCta}>
                  <Text style={Styles.heroCtaText}>Leia a Notícia Completa</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        </View>
      <View style={Styles.footer}>
        <Text style={Styles.footerText}>© 2026 ImpactoNews. Todos os direitos reservados. Última atualização em 05/02/2026.</Text>
      </View>
      </ScrollView>

    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#ff0000ff',
    elevation: 4,
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
  },
  searchText: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  searchBtn: {
    backgroundColor: '#333',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBtnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  spacer: {
    height: 20,
  },
  hero: {
    height: 300,
    marginBottom: 30,
    borderRadius: 10,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  heroImageStyle: {
    borderRadius: 10,
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
  },
  heroTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  heroCta: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  heroCtaText: {
    color: 'white',
    fontWeight: 'bold',
  },
  outrasNoticias: {
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
  },
  footer: {
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  footerText: {
    fontSize: 14,
    color: '#555',
  },
});

