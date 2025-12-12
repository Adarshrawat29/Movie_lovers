const { createTheme } = require("@mui/material");


const backgroundcolour = "#000000ff";
const primaryColour = "#344666";
const textcolour = "#898D49";
const secondarycolour = "#8D495B";
const highlightcolour = "#498D6D";

let theme = createTheme({
    palette: {
        mode: "light",
        background: { default: backgroundcolour },
        primary: { main: primaryColour },
        secondary: { main: secondarycolour },
        tertiary: { main: highlightcolour },
        icon: { main: textcolour },
    }
})

const backgroundcolourdark = "#000000ff";
const primaryColourdark = "#030d1dff";
const textcolourdark = "#898D49";
const secondarycolourdark = "#280e15ff";
const highlightcolourdark = "#254335ff";

let darktheme = createTheme({
    palette: {
        mode: "dark",
        background: { default: backgroundcolourdark },
        primary: { main: primaryColourdark },
        secondary: { main: secondarycolourdark },
        tertiary: { main: highlightcolourdark },
        icon: { main: textcolourdark },
    }
})




export { theme, darktheme };
