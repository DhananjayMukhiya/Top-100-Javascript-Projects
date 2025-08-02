const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyMsg = document.querySelector("[data-copyMsg]");
const copyBtn = document.querySelector("[data-copy]");
const lengthNumber = document.querySelector("[data-lengthNumber]");
const inputSlider = document.querySelector("[data-lengthslider]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const strengthIndicator = document.querySelector("[data-strengthIndicator]");
const generateBtn = document.querySelector(".generate-btn");
const allcheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '~`!@#$%^&*()-_=+\|[]{}:;",./<>?'


let password = "";
let passwordLength = 10;
let checkCount = 0;
//set strength circle color to gray
setIndicator("#ccc");
handleSlider();

//set password length

function handleSlider() {
    inputSlider.value = passwordLength;
    lengthNumber.innerText = passwordLength;
    const min = inputSlider.min;
    const max = inputSlider.max;
    inputSlider.style.backgroundSize = ((passwordLength-min)*100/(max-min)) + "% 100%";
}

function setIndicator(color) {
    strengthIndicator.style.backgroundColor = color;
    strengthIndicator.style.boxShadow = `0px 0px 10px 1px ${color}`;
}

function getrandomInteger(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}


function generateRandomNumber() {
    return getrandomInteger(0, 9);
}

function generateLowerCase() {
    return String.fromCharCode(getrandomInteger(97, 123));
}

function generateUpperCase() {
    return String.fromCharCode(getrandomInteger(65, 91));
}

function generateSymbols() {
    const randNum = getrandomInteger(0, symbols.length);
    return symbols.charAt(randNum);
}

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator("#0f0");
    } else if (
        (hasLower || hasUpper) &&
        (hasNum || hasSym) &&
        passwordLength >= 6
    ) {
        setIndicator("#ff0");
    } else {
        setIndicator("#f00");
    }
}

async function copyContent() {
    passwordDisplay.select();
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "copied!";
    }
    catch (e) {
        copyMsg.innerText = "failed!";
    }

    //to make copy wala span visible
    copyMsg.classList.add("active");

    setTimeout(() => {
        copyMsg.classList.remove("active");
    }, 2000);
}

inputSlider.addEventListener('input', (e) => {
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click', () => {
    if (passwordDisplay.value) {
        copyContent();
    }
});

function handlecheckBoxChange() {
    console.log("handle check box run successfully");
    checkCount = 0;
    allcheckBox.forEach((checkbox) => {
        if (checkbox.checked) {
            checkCount++;
        }
    });

    //special condition
    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
}

allcheckBox.forEach((checkbox) => {
    checkbox.addEventListener('change', handlecheckBoxChange);
})

//shuffle password
function shufflepassword(Array){
    //fisher Yets Method
    for(let i = Array.length - 1; i>0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = Array[i];
        Array[i] = Array[j];
        Array[j] = temp;
    }
    let str = "";
    Array.forEach((el) => (str += el));
    return str;
}

generateBtn.addEventListener('click', () => {
    console.log("non of the checkbox are selected start");
    //mone of the checkbox are selected
    if (checkCount <= 0){
        return;
    }

    console.log("non of the checkbox are selected end");

    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }

    console.log("passlength equal to checkcount");

    //lets start the journey to find new password

    //remove old password
    password = "";

    //lets put the stuff mentioned by checkbox

    // if(uppercaseCheck.checked) {
    //     password += generateUpperCase();
    // }

    // if(lowercaseCheck.checked) {
    //     password += generateLowerCase();
    // }

    // if(numbersCheck.checked) {
    //     password += (generateRandomNumber);
    // }

    // if(symbolsCheck.checked) {
    //     password += generateSymbols();
    // }

    let funcArr = [];

    if (uppercaseCheck.checked) {
        funcArr.push(generateUpperCase);
    }
    if (lowercaseCheck.checked) {
        funcArr.push(generateLowerCase);
    }
    if (numbersCheck.checked) {
        funcArr.push(generateRandomNumber);
    }
    if (symbolsCheck.checked) {
        funcArr.push(generateSymbols);
    }

    console.log("pushing charecter in arrey");

    //compulsry addition

    for(let i = 0; i<funcArr.length; i++) {
        password += funcArr[i]();
    }

    console.log("compulsay addition complete");
    //remaining addtion

    for(let i = 0; i<passwordLength-funcArr.length; i++) {
        let randomIndex = getrandomInteger(0, funcArr.length);
        password += funcArr[randomIndex]();
    }
    console.log("remnaining addition complete");


    //shuffle the password
    password = shufflepassword(Array.from(password));

    console.log("suffreing addition complete");
    //show in UI
    passwordDisplay.value = password;
    console.log("pasword display complete");

    //calculate strength
    calcStrength();

    console.log("call strength complete");
})

