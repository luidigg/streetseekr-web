// PrivacyPolicy.tsx
import React from 'react';
import { Container, Typography, Link } from '@mui/material';
import '../assets/styles/terms&privacy.css'; // Import CSS

const PrivacyPolicy: React.FC = () => {
    return (
      <Container className="container">
        <Typography variant="h4" gutterBottom>
          Política de Privacidade
        </Typography>
  
        <Typography className="privacy-policy">
          Esta Política de Privacidade descreve como suas informações pessoais são coletadas, usadas e
          compartilhadas quando você usa nosso serviço.
        </Typography>
  
        <Typography variant="h5">1. Informações Pessoais que Coletamos</Typography>
        <Typography>
          Quando você utiliza nosso serviço, podemos coletar informações pessoais, como seu nome, data
          de nascimento e endereço de e-mail.
        </Typography>
  
        <Typography variant="h5">2. Uso das Informações</Typography>
        <Typography>
          Utilizamos as informações coletadas para fornecer e manter nosso serviço, além de melhorar
          e personalizar sua experiência.
        </Typography>
  
        <Typography variant="h5">3. Compartilhamento de Informações</Typography>
        <Typography>
          Não compartilhamos suas informações pessoais com terceiros, exceto quando necessário para
          fornecer nosso serviço ou conforme exigido por lei.
        </Typography>
  
        <Typography variant="h5">4. Segurança</Typography>
        <Typography>
          Implementamos medidas de segurança para proteger suas informações pessoais contra acesso
          não autorizado ou divulgação.
        </Typography>
  
        <Typography variant="h5">5. Retenção de Dados</Typography>
        <Typography>
          Mantemos suas informações pessoais apenas pelo tempo necessário para os fins pelos quais
          foram coletadas.
        </Typography>
  
        {/* Adicione mais cláusulas conforme necessário */}
  
        <Typography variant="h6" color="textSecondary" className="update-info">
          Última Atualização: 11/12/2023
        </Typography>
      </Container>
    );
  };

export default PrivacyPolicy;
