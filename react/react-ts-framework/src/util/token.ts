const tokenName = "token_key"

function setToken(token: string) {
    return localStorage.setItem(tokenName, token)
}

function getToken() {
    return localStorage.getItem(tokenName)
}

function clearToken() {
    localStorage.removeItem(tokenName)
}

export {
    setToken,
    getToken,
    clearToken
}
