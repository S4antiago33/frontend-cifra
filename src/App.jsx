import styled from "styled-components";
import { Logo } from "./components/Logo";

const AppContainer = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
`;

const Header = styled.header`
    background-color: #059669;
    color: white;
    padding: 1rem;
    display: flex;
    justify-content: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const Main = styled.main`
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem; 
`;

const LoginFormContainer = styled.div`
    width: 100%;
    max-width: 24rem;
    background-color: white;
    padding: 2rem;
    border-radius: 0.5rem;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #4b5563;
`;

const Input = styled.input`
  margin-top: 0.25rem;
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #059669;
    box-shadow: 0 0 0 2px rgba(5, 150, 105, 0.3);
  }
`;

const Button = styled.button`
  width: 100%;
  background-color: #059669;
  color: white;
  padding: 0.75rem;
  margin-top: 1rem;
  border-radius: 0.375rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;

  &:hover {
    background-color: #047857;
  }
`;

const Subtext = styled.p`
  text-align: center;
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 1.5rem;

  a {
    color: #059669;
    font-weight: 600;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

function App() {
  return (
    <AppContainer>
      <Header>
        <Logo />
      </Header>
      <Main>
        <LoginFormContainer>
          <Title>Acesse sua conta</Title>
          <Form>
            <div>
              <Label htmlFor="cpf">CPF</Label>
              <Input type="text" id="cpf" placeholder="000.000.000-00" />
            </div>
            <div>
              <Label htmlFor="password">Senha</Label>
              <Input type="password" id="password" placeholder="Sua senha de 6 dígitos" />
            </div>
            <Button type="submit">Entrar</Button>
          </Form>
          <Subtext>
            Ainda não é cliente? <a href="#">Abra sua conta</a>
          </Subtext>
        </LoginFormContainer>
      </Main>
    </AppContainer>
  );
}

export default App;