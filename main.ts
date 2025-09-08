/**
 * SPDX-FileCopyrightText: Marc Hanisch
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * This project implements a Binary Coded Decimal (BCD) clock for the BBC micro:bit.
 */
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
function getBinaryDecimal(val: number): number[] {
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

function plotBinary (x: number, binaryDecimal: number[]) {
    interface TBinaryDisplayMap {
        [binary: number]: number;
    }
    const binaryDisplayMap: TBinaryDisplayMap = {
        8: 1,
        4: 2,
        2: 3,
        1: 4
    }
    for (let y = 1; y <= 4; y++) {
        led.unplot(x, y)
    }
    binaryDecimal.forEach(function (val) {
        led.plot(x, binaryDisplayMap[val])
    })
}

function displayHours () {
    const digits = getDigits(hours)
    const tenValues = getBinaryDecimal(digits[0])
    const oneValues = getBinaryDecimal(digits[1])
    plotBinary(0, tenValues)
    plotBinary(1, oneValues)
}

function displayMinutes() {
    const digits = getDigits(minutes)
    const tenValues = getBinaryDecimal(digits[0])
    const oneValues = getBinaryDecimal(digits[1])
    plotBinary(3, tenValues)
    plotBinary(4, oneValues)
}

function displaySeconds() {
    const digits = getDigits(seconds)
    const tenValues = getBinaryDecimal(digits[0])
    // just show the ten digit
    plotBinary(2, tenValues)
    led.toggle(2, 0)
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
    seconds = seconds + 1
    if (seconds == 60) {
        seconds = 0
        minutes = minutes + 1
    } 
    if (minutes == 60) {
        minutes = 0
        hours = hours + 1
    }
    if (hours == 24) {
        hours = 0
    }
    displayHours()
    displayMinutes()
    displaySeconds()
})
