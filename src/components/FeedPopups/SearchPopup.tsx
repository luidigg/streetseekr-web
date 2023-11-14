import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Input } from '@mui/material';

import '../../assets/styles/PopupStyles.css';

const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    backdropFilter: 'blur(10px)',
};

const closeIcon = {
    color: '#FF9820',
    width: '20px',
    marginLeft: '95%',
}

const popupStyle: React.CSSProperties = {
    padding: '2rem',
    paddingTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px',
    color: '#FF9820',
    background: '#000',
    width: '400px',
    height: '550px',
    border: 'solid 2px orange',
    borderRadius: '20px',
};

const inputStyle: React.CSSProperties = {
    borderRadius: '10px',
    color: '#000',
    background: '#fff',
    padding: '15px',
    height: '45px',
};

const searchResultStyle: React.CSSProperties = {
    height: '100%',
    width:'100%',
    overflowY: 'auto',
    marginTop: '5px',
    paddingTop: '0',
};

const resultStyle: React.CSSProperties = {
    backgroundColor: '#FF9820',
    borderRadius: '5px',
    marginBottom: '5px',
    color: '#000',
    width: '99%',
}

type SearchPopupProps = {
    togglePopup: () => void;
};

const SearchPopup: React.FC<SearchPopupProps> = ({ togglePopup }) => {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [searchResults, setSearchResults] = useState<any[]>([]); // Você deve definir o tipo dos resultados da pesquisa com base na sua fonte de dados.

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);
    };

    useEffect(() => {
        // Simulação de resultados fictícios após 1 segundo (você pode ajustar o tempo)
        const simulatedResults = [
            { name: 'Usuário 1', username: '@user1' },
            { name: 'Usuário 2', username: '@user2' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
            { name: 'Usuário 3', username: '@user3' },
        ];

        if (searchQuery) {
            setSearchResults(simulatedResults);
        } else {
            setSearchResults([]);
        }
    }, [searchQuery]);

    return (
        <div style={overlayStyle}>
            <Paper elevation={0} sx={popupStyle} className='search-list'>
                <IconButton sx={closeIcon} onClick={togglePopup} aria-label="Clear Input">
                    <CloseIcon />
                </IconButton>
                <h2>Pesquisar pessoas</h2>
                <Input
                    placeholder="Digite o @ de quem você deseja encontrar"
                    type='text'
                    fullWidth
                    sx={inputStyle}
                    value={searchQuery}
                    onChange={handleSearchChange}
                    disableUnderline={true}
                />
                <List sx={searchResultStyle}>
                    {searchResults.map((result, index) => (
                        <ListItem sx={resultStyle} key={index}>
                            <ListItemText primary={result.name} secondary={result.username} />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </div>
    );
};

export default SearchPopup;