let seconds = 0
let hours = 0
let minutes = 0
let screenOn = true

// get the ten and one digit of a number
function getDigits(val: number): number[] {
    let digits: number[] = []
    // ten digit
    digits.push(Math.floor(val / 10))
    // one digit
    digits.push(val % 10)
    return digits
}

// get an array of binary values from a number
function getBinaryValues(val: number): number[] {
    let values: number[] = []
    const binaryValues = [8, 4, 2, 1]
    binaryValues.forEach((binary) => {
        if (val >= binary) {
            values.push(binary)
            val -= binary
        }
    })
    return values
}

function setBinaryLeds (x: number, leds: any[]) {
    for (let y = 1; y <= 4; y++) {
        led.unplot(x, y)
    }
    leds.forEach(function (val) {
        if (val == 8) {
            led.plot(x, 1)
        }
        if (val == 4) {
            led.plot(x, 2)
        }
        if (val == 2) {
            led.plot(x, 3)
        }
        if (val == 1) {
            led.plot(x, 4)
        }
    })
}

function displayHours () {
    const digits = getDigits(hours)
    const tenValues = getBinaryValues(digits[0])
    setBinaryLeds(0, tenValues)
    const oneValues = getBinaryValues(digits[1])
    setBinaryLeds(1, oneValues)
}

function displayMinutes() {
    const digits = getDigits(minutes)
    const tenValues = getBinaryValues(digits[0])
    setBinaryLeds(3, tenValues)
    const oneValues = getBinaryValues(digits[1])
    setBinaryLeds(4, oneValues)
}

function displaySeconds() {
    const digits = getDigits(seconds)
    const tenValues = getBinaryValues(digits[0])
    // just show the ten digit
    setBinaryLeds(2, tenValues)
    led.toggle(2, 0)
    console.log(seconds)
}

// A Button - set the hours
input.onButtonPressed(Button.A, function () {
    seconds = 0
    if (hours < 23) {
        hours = hours + 1
    } else {
        hours = 0
    }
    displayHours()
})

// B Button - set the minutes
input.onButtonPressed(Button.B, function () {
    seconds = 0
    if (minutes < 59) {
        minutes = minutes + 1
    } else {
        minutes = 0
    }
    displayMinutes()
})

// AB Buttons - switch screen on / off
input.onButtonPressed(Button.AB, function () {
    screenOn = !screenOn
    led.enable(screenOn)
})

basic.forever(function () {
    basic.pause(1000)
    if (seconds < 59) {
        seconds = seconds + 1
    } else {
        seconds = 0
        if (minutes < 59) {
            minutes = minutes + 1
        } else {
            minutes = 0
            if (hours < 23) {
                hours = hours + 1
            } else {
                hours = 0
            }
            displayHours()
        }
        displayMinutes()
    }
    displaySeconds()
})
