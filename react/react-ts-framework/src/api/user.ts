import request from "@/util/request"

export type LoginParam = {
    name: string,
    code: string
}

export function getProfile() {
    return request({
        url: "/user/profile", method: "get"
    })
}

export function login(params: LoginParam) {
    return request({
        url: "/authorizations", method: "post", data: params
    })
}
