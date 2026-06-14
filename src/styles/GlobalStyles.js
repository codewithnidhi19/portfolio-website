import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`

 @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  html{
    scroll-behavior:smooth;
  }

  body{
    background:#050816;
    color:white;
    font-family:'Outfit', sans-serif;
    overflow-x:hidden;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a{
    text-decoration:none;
    color:inherit;
  }

  button{
    font-family:'Outfit', sans-serif;
  }
`;

export default GlobalStyles;