document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "passwords"

    const getPasswords = () => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
        } catch {
            return []
        }
    }

    const getRandomIndex = (max) => {
        const array = new Uint32Array(1)
        crypto.getRandomValues(array)
        return array[0] % max
    }

    const generatePassword = () => {
        const upperCase = document.getElementById("upper").checked
        const lowerCase = document.getElementById("lower").checked
        const numbers = document.getElementById("num").checked
        const specialChar = document.getElementById("special-char").checked
        const length = parseInt(document.getElementById("lenght").value, 10) || 6
        const holder = document.getElementById("password-holder")

        let chars = ""
        if (upperCase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if (lowerCase) chars += "abcdefghijklmnopqrstuvwxyz"
        if (numbers) chars += "0123456789"
        if (specialChar) chars += "!@#$%^&*"

        // Agar kuch select nahi kiya to default lowercase
        if (chars === "") chars = "abcdefghijklmnopqrstuvwxyz"

        let password = ""
        for (let i = 0; i < length; i++) {
            password += chars[getRandomIndex(chars.length)]
        }
        holder.textContent = password
    }

    const savePassword = () => {
        const appNameInput = document.getElementById("app-name")
        const appPasswordInput = document.getElementById("app-password")
        const appName = appNameInput.value.trim()
        const appPassword = appPasswordInput.value.trim()

        if (!appName || !appPassword) return false

        const passwords = getPasswords()
        passwords.push({
            id: Date.now(),
            appname: appName,
            appassword: appPassword
        })
        localStorage.setItem(STORAGE_KEY, JSON.stringify(passwords))

        appNameInput.value = ""
        appPasswordInput.value = ""
        return true
    }

    const displayPass = () => {
        const container = document.getElementById("display-pass")
        container.innerHTML = ""

        const data = getPasswords()
        if (data.length === 0) {
            const empty = document.createElement("div")
            empty.textContent = "No saved passwords yet."
            container.appendChild(empty)
            return
        }

        data.forEach((element) => {
            const item = document.createElement("div")
            item.textContent = `${element.appname} : ${element.appassword}`
            container.appendChild(item)
        })
    }

    document.getElementById("generator").addEventListener("submit", (e) => {
        e.preventDefault()
        generatePassword()
    })

    document.getElementById("save-password").addEventListener("submit", (e) => {
        e.preventDefault()
        if (savePassword()) {
            displayPass()
        }
    })

    document.getElementById("Clear").addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY)
        displayPass()
    })

    // Page load par saved passwords dikhao
    displayPass()
})