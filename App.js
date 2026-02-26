import * as React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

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
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro Usuário</Text>

      <TextInput placeholder="Nome" style={styles.input} />
      <TextInput placeholder="CPF" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}



function ListaScreen({ navigation }) {

  const [contatos, setContatos] = React.useState([
    { id: '1', nome: 'Marcos Andrade', telefone: '81 988553424' },
    { id: '2', nome: 'Patrícia Tavares', telefone: '81 998765332' }
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Contatos</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('NovoContato', { setContatos, contatos })
        }
      >
        <Text style={styles.buttonText}>Novo Contato</Text>
      </TouchableOpacity>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('EditarContato', {
                contato: item,
                contatos,
                setContatos
              })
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


function NovoContatoScreen({ route, navigation }) {
  const { contatos, setContatos } = route.params;

  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [telefone, setTelefone] = React.useState('');

  function salvar() {
  if (!nome.trim() || !telefone.trim()) {
    alert('Preencha nome e telefone');
    return;
  }

  const novo = {
    id: Date.now().toString(),
    nome,
    email,
    telefone
  };

  setContatos([...contatos, novo]);
  navigation.goBack();
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Contato</Text>

      
      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      
      <TextInput
        placeholder="E-mail"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      
      <TextInput
        placeholder="Telefone"
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
      />

      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}



function EditarContatoScreen({ route, navigation }) {
  const { contato, contatos, setContatos } = route.params;

  const [nome, setNome] = React.useState(contato.nome);
  const [email, setEmail] = React.useState(contato.email);
  const [telefone, setTelefone] = React.useState(contato.telefone);

  function alterar() {
    const atualizados = contatos.map((c) =>
      c.id === contato.id ? { ...c, nome, email, telefone } : c
    );

    setContatos(atualizados);
    navigation.goBack();
  }

  function excluir() {
    const filtrados = contatos.filter((c) => c.id !== contato.id);
    setContatos(filtrados);
    navigation.goBack();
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
        <Stack.Screen name="EditarContato" component={EditarContatoScreen} options={{ title: 'Contato' }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#000000',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  },
  button: {
    backgroundColor: '#467a57',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10
  },
  buttonRed: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    marginBottom: 10
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: '#e086b3',
    borderRadius: 20,
    marginRight: 10
  },
  nome: {
    fontWeight: 'bold'
  }
});