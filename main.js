var userChoice;

function checkLogin(userList, passList) {
  for (var i = 0; i < userList.length; i++) {
    if ((userList[i] == getText("UsernameBox")) && (passList[i] ==
getText("passwordBox"))) {
      return true;
    }
  }
  return false;
}

onEvent("login_button", "click", function() {
  var userList = ["CryptoLover1","ScouterIsBetter", "MoneyTime"];
  var passList = ["CryptoYAY", "IloveCrypto", "BestApp!"];
  if (checkLogin(userList, passList)) {
    setProperty("invalidLoginText","hidden",true);
    setScreen("cryptoScreen");
  } else {
    setProperty("invalidLoginText","hidden",false);
  }
});

onEvent("coinDropdown","change", function() {
  userChoice = getText("coinDropdown");
  if (userChoice == "Bitcoin"){
    setProperty("cryptoScreen","image","Bitcoin.jpeg");
  } else if (userChoice == "Dogecoin"){
    setProperty("cryptoScreen","image","doge.jpeg");
  } else if (userChoice == "Ethereum"){
    setProperty("cryptoScreen","image","etheruem.jpeg");
  }
});

onEvent("calculateButton", "click", function() {
  var coin = getText("coinDropdown");
  var date = getText("dateInput");
  var shares = Number(getText("sharesInput"));
  var latestDate = "7/6/2021";

  if (date === "" || isNaN(shares) || shares <= 0) {
    setText("outputBox", "Enter a valid date and shares.");
    return;
  }

  readRecords("Cryptocurrency Historical Prices", {Name: coin, Date:
latestDate}, function(records) {
    if (records.length > 0) {
      var price = Number(records[0].Price);
      var totalValue = price * shares;

      setText(
        "outputBox",
        "$" + totalValue.toFixed(2)
      );
    } else {
      setText("outputBox", "No data found. Check coin and date.");
    }
  });
});
