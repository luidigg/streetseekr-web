// TermsOfService.tsx
import React from 'react';
import { Container, Typography, Link } from '@mui/material';
import '../assets/styles/terms&privacy.css'; // Import CSS

const TermsOfService: React.FC = () => {
    return (
        <Container className="container">
            <Typography variant="h4" gutterBottom>
                Termos de Serviço
            </Typography>

            <Typography variant="h5">1. Aceitação dos Termos</Typography>
            <Typography>
                Ao acessar ou usar a aplicação, você concorda em cumprir estes Termos de Serviço e todas as
                leis e regulamentos aplicáveis.
            </Typography>

            <Typography variant="h5">2. Uso do Serviço</Typography>
            <Typography>
                Você concorda em usar o serviço apenas para fins legais e de acordo com estes termos. Não
                use o serviço de maneira que possa prejudicar, desativar, sobrecarregar ou comprometer os
                servidores ou redes.
            </Typography>

            <Typography variant="h5">3. Privacidade</Typography>
            <Typography>
                Respeitamos sua privacidade. Leia nossa{' '}
                <Link href="/privacy-policy">Política de Privacidade</Link> para entender como tratamos
                suas informações pessoais.
            </Typography>

            <Typography variant="h5">4. Alterações nos Termos</Typography>
            <Typography>
                Reservamos o direito de modificar estes termos a qualquer momento. As alterações entram em
                vigor imediatamente após serem publicadas no site.
            </Typography>

            <Typography variant="h5">5. Lei Aplicável</Typography>
            <Typography>
                Estes termos são regidos e interpretados de acordo com as leis do Brasil.
            </Typography>

            <Typography variant="h5">6. Responsabilidades do Usuário</Typography>
            <Typography>
                O usuário é responsável por manter a confidencialidade de suas credenciais de acesso e
                concorda em não compartilhar sua conta com terceiros.
            </Typography>

            <Typography variant="h5">7. Suspensão do Serviço</Typography>
            <Typography>
                Reservamos o direito de suspender o serviço a qualquer momento, sem aviso prévio, se
                identificarmos atividades suspeitas ou violações destes termos.
            </Typography>

            {/* Adicione mais cláusulas conforme necessário */}

            <Typography variant="h6" color="textSecondary" className="update-info">
                Última Atualização: 11/12/2023
            </Typography>
        </Container>
    );
};

export default TermsOfService;
