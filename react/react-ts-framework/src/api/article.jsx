import request from "@/util/request"

export function getChannelApi() {
    return request({
        url: "/channels", method: "get"
    })
}

export function getArticleList(params) {
    return request({
        url: "/mp/articles", method: "get", data: params
    })
}


export function createArticleApi(params) {
    return request({
        url: "/mp/articles?draft=false", method: "post", data: params
    })
}


export function deleteArticle(id) {
    return request({
        url: `/mp/articles/${id}`, method: "delete"
    })
}

export function getArticleById(id) {
    return request({
        url: `/mp/articles/${id}`, method: "get"
    })
}

// 更新文章表单

export function updateArticleApi(data) {
    return request({
        url: `/mp/articles/${data.id}?draft=false`, method: 'put', data
    })
}
