import styled from 'styled-components';

const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem; /* 8px */
`;

const LogoIcon = styled.svg`
    height: 2rem; /* 3px */
    width: 2rem; /* 3px */
`;

const LogoText = styled.span`
    font-size: 1.25rem; /* 20px */
    font-weight: 700;
`;

export function Logo() {

    return (
        <LogoContainer>
            <LogoIcon
             xmlns="http://www.w3.org/2000/svg"
             fill="none"
             viewBox="0 0 24 24"
             stroke="currentColor"
             strokeWidth={2}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4v1h-4zm-7 6a7 7 0 1114 0 7 7 0 01-14 0z"
                />  
            </LogoIcon> 
            <LogoText>CifraBank</LogoText> 
        </LogoContainer>
    );
}
    
