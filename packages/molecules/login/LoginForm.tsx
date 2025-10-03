import { Box, Input, Button, VStack, Heading, Flex, Alert, AlertIcon } from '@chakra-ui/react';
import { useState } from 'react';
import { supabase } from '@/packages/supabase/src/supabase';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      const { data, error } = await supabase.auth.signInWithPassword({ email: email,password: password, })
      if (error) {
        setError(error.message);
        return;
      }if (data.user) {
        console.log('Token: ', data.session?.access_token);
      }
    }catch (err) {
      setError(`Error: ${err}`);
      console.error('Error:', err);
    }finally {
      setLoading(false);
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center">
      <Box p={6} maxW="400px" w="full" bg="white" shadow="md" rounded="md">
        <VStack spacing={4}>
          <Heading size="md">Login</Heading>
          {error && (
            <Alert status="error" rounded="md">
              <AlertIcon />
              {error}
            </Alert>
          )}
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" type="password" />
          <Button colorScheme="blue" width="full"onClick={handleLogin}isLoading={loading}loadingText="Iniciando sesión...">
            Entrar
          </Button>
        </VStack>
      </Box>
    </Flex>
  );
};

export { LoginForm };