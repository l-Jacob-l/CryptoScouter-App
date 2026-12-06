# CryptoScouter

A cryptocurrency portfolio calculator built in Code.org App Lab (JavaScript) as the final project for AP Computer Science Principles.

**Written:** 2025, for AP CSP (uploaded to GitHub later; see the commit history for the upload date)
**Built with:** a classmate, Joe (the project was titled "Joe + Jacob Final Project")

## What it does
- **Login screen:** checks a username and password against stored lists (`checkLogin`) and shows an error message when they don't match. The accounts in the code are demo accounts only.
- **Coin selector:** a dropdown (Bitcoin, Dogecoin, Ethereum) that changes the background image of the screen.
- **Portfolio calculator:** the user enters a date and number of shares, and the app looks up the coin's price in the "Cryptocurrency Historical Prices" data table with `readRecords` and shows the total value. It validates the inputs and shows a message if no data is found.

## Concepts used
Functions with parameters, loops over parallel lists, conditionals, event handlers, input validation, and reading records from a data table.

## Try it live
**[Open CryptoScouter in App Lab](https://studio.code.org/projects/applab/56bba820-c7f6-47b1-a27b-4278e930907b)** to use the full app with its screens, images, and data table.

## Running the code yourself
`main.js` is the code from the App Lab project. To rebuild it, create an App Lab project, paste the code into the editor, and add the screens (`loginScreen`, `cryptoScreen`), the matching UI elements, the images, and the "Cryptocurrency Historical Prices" data table.
