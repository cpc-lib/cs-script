import request from "@/util/request"

export function getProfile() {
    return request({
        url: "/api/user/profile", method: "get"
    })
}

export function login(params) {
    return request({
        url: "/api/authorizations", method: "post", data: params
    })
}
