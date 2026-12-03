import api from './api'

export default async function http(method: string, url: string, data: unknown = null) {
  try {
    const response = await api.request({
        method: method,
        url: url,
        data: data
    })

    return response.data

  } catch (error) {
    throw error
  }
}