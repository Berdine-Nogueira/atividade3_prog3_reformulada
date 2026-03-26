import * as React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import api from './services/api';

const Stack = createNativeStackNavigator();

function LoginScreen({ navigation }) {
  const [login, setLogin] = React.useState('');
  const [senha, setSenha] = React.useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Login"
        style={styles.input}
        value={login}
        onChangeText={setLogin}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Lista')}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonRed}
        onPress={() => navigation.navigate('CadastroUsuario')}
      >
        <Text style={styles.buttonText}>Cadastro</Text>
      </TouchableOpacity>
    </View>
  );
}

function CadastroUsuarioScreen({ navigation }) {
  const [nome, setNome] = React.useState('');
  const [cpf, setCpf] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [senha, setSenha] = React.useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro Usuário</Text>

      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="CPF" style={styles.input} value={cpf} onChangeText={setCpf} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} value={senha} onChangeText={setSenha} />

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

// 🔄 LISTA (GET)
function ListaScreen({ navigation }) {
  const [contatos, setContatos] = React.useState([]);

  async function carregarContatos() {
    try {
      const response = await api.get('/contatos');
      setContatos(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregarContatos();
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Contatos</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('NovoContato')}
      >
        <Text style={styles.buttonText}>Novo Contato</Text>
      </TouchableOpacity>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('EditarContato', { contato: item })
            }
          >
            <View style={styles.avatar} />
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text>{item.telefone}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ➕ POST
function NovoContatoScreen({ navigation }) {
  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [telefone, setTelefone] = React.useState('');

  async function salvar() {
    if (!nome.trim() || !telefone.trim()) {
      alert('Preencha nome e telefone');
      return;
    }

    try {
      await api.post('/contatos', {
        nome,
        email,
        telefone
      });

      navigation.navigate('Lista');
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Contato</Text>

      <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
      <TextInput placeholder="E-mail" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Telefone" style={styles.input} value={telefone} onChangeText={setTelefone} />

      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

// ✏️ PUT + ❌ DELETE
function EditarContatoScreen({ route, navigation }) {
  const { contato } = route.params;

  const [nome, setNome] = React.useState(contato.nome);
  const [email, setEmail] = React.useState(contato.email);
  const [telefone, setTelefone] = React.useState(contato.telefone);

  async function alterar() {
    try {
      await api.put(`/contatos/${contato.id}`, {
        nome,
        email,
        telefone
      });

      navigation.navigate('Lista');
    } catch (error) {
      console.log(error);
    }
  }

  async function excluir() {
    try {
      await api.delete(`/contatos/${contato.id}`);
      navigation.navigate('Lista');
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Contato</Text>

      <Text>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text>E-mail</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} />

      <Text>Telefone</Text>
      <TextInput style={styles.input} value={telefone} onChangeText={setTelefone} />

      <TouchableOpacity style={styles.button} onPress={alterar}>
        <Text style={styles.buttonText}>Alterarar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonRed} onPress={excluir}>
        <Text style={styles.buttonText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );
}

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="CadastroUsuario" component={CadastroUsuarioScreen} />
        <Stack.Screen name="Lista" component={ListaScreen} />
        <Stack.Screen name="NovoContato" component={NovoContatoScreen} />
        <Stack.Screen name="EditarContato" component={EditarContatoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#000', padding: 10, marginBottom: 15, borderRadius: 5 },
  button: { backgroundColor: '#467a57', padding: 15, borderRadius: 5, alignItems: 'center', marginBottom: 10 },
  buttonRed: { backgroundColor: 'red', padding: 15, borderRadius: 5, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  card: { flexDirection: 'row', alignItems: 'center', padding: 15, borderWidth: 1, borderColor: '#000', borderRadius: 8, marginBottom: 10 },
  avatar: { width: 40, height: 40, backgroundColor: '#e086b3', borderRadius: 20, marginRight: 10 },
  nome: { fontWeight: 'bold' }
});