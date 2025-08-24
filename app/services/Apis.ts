import Cookies from "js-cookie"
import { CookieName } from "~/utils/functions"

export const BaseURL = `https://api.dev.andspare.com/api/v1`

const auth = `auth/`
const finance = `finance/`
const towing_service = `towing-service/`
const vendor = `vendor/`
const mechanics = `mechanics/`
const user_profile = `user-profile/`
const marketplace = `marketplace/`
const notifications = `notifications/`
const orders = `order/`
const logistics = `logistics/`
const support = `support/`
const conversations = `conversations/`
const cart = `cart/`
const webs = `website/`
const user_vehicles = `user-vehicles/`


const userVehicles_urls = {
    call: user_vehicles + ``,
    create_or_get: user_vehicles + `create-or-get/`,
    by_user: user_vehicles + `by-user/`,
    my_vehicles: user_vehicles + `my-vehicles/`,
}

const cart_urls = {
    add: cart + 'add-to-cart/',
    view: cart + 'view-cart/',
}

const conversations_urls = {
    all: conversations + '',
    new: conversations + '',
}

const support_urls = {
    feedback: support + `feedback/`,
    subscriptions: support + `subscriptions/`,
}

const logistics_urls = {
    profile: logistics + `profile/`,
    update_business: logistics + `profile/update-me/`,
    my_business: logistics + `profile/my-business/`,
}

const auth_urls = {
    google_oauth: auth + 'google-oauth/',
    logout: auth + 'logout/',
    password_reset: auth + 'password-reset/',
    register: auth + 'register/',
    send_otp: auth + 'send-otp/',
    user_types: auth + 'user-types/',
    verify_user: auth + 'verify-user/',
    login: auth + 'login/',
}
const marketplace_urls = {
    mechanic_services: marketplace + 'mechanics/services/',
    mechanics: marketplace + `mechanics/`,
    mechanic_service_campaign: marketplace + `mechanics/service-campaign/`,
    mechanic_service_listing: marketplace + `mechanics/service-listing/`,
    mechanic_service_request: marketplace + `mechanics/service-request/`,
    towings: marketplace + `towing/`,
    towing_services: marketplace + `towing/services/`,
    towing_service_campaign: marketplace + `towing/service-campaign/`,
    towing_service_listing: marketplace + `towing/service-listing/`,
    towing_service_request: marketplace + `towing/service-request/`,
    spare_parts: marketplace + `spare-parts/`,
    vendor_campaign: marketplace + `vendor/campaign/`,
    vendor_priority_listing: marketplace + `vendor/priority-listing/`,
}
const finance_urls = {
    all: finance + '',
    create: finance + '',
    update: finance + '',
    delete: finance + '',
    single: finance + '',
    payment_types: finance + 'payment-types/',
    my_wallet: finance + 'wallet/my-wallet/',
    activate_wallet: finance + `wallet/activate/`,
    wallet_bank_account: finance + `wallet-bank-account/`,
    insights: finance + `insights/`,
    initiate_transaction: finance + `transactions/initiate/`,
    wallet: finance + `wallet/`,
    beneficiaries: finance + `wallet/beneficiaries/`,
    add_beneficiary: finance + `wallet/add-beneficiary`,
    remove_beneficiary: finance + `wallet/remove-beneficiary`,
    transfer: finance + `wallet/transfer`,
}

const mechanics_urls = {
    all: mechanics + '',
    create: mechanics + '',
    update: mechanics + '',
    delete: mechanics + '',
    single: mechanics + '',
    campaign: mechanics + 'campaign/',
    create_campaign: mechanics + 'campaign/create/',
    priority_listing: mechanics + 'priority-listing/',
    business_types: mechanics + 'business_types/',
    feeds: mechanics + 'feeds/',
    my_business: mechanics + 'my-business/',
    review: mechanics + '',
    ratings: mechanics + 'ratings/',
    ratings_stats: mechanics + 'ratings/our-stats/',
    appointments: mechanics + 'apointments/',
    services: mechanics + 'services/',
    update_business: mechanics + `update-me/`,
    appointments_booking_insights: mechanics + `apointments/booking-insights/`,
}

const order_urls = {
    all: orders + '',
    create: orders + '',
    update: orders + '',
    delete: orders + '',
    single: orders + '',
}

const vendor_urls = {
    all: vendor + '',
    create: vendor + '',
    update: vendor + '',
    delete: vendor + '',
    single: vendor + '',
    orders: vendor + 'orders/',
    reviews: vendor + 'reviews/',
    campaigns: vendor + 'campaigns/',
    priority_listing: vendor + 'priority-listing/',
    business_types: vendor + 'business_types/',
    inventory: vendor + `inventory/`,
    business_profile: vendor + `business-profile/`,
    my_business: vendor + `business-profile/my-business/`,
    update_business: vendor + `business-profile/update-business/`,
    all_inventory_categories: vendor + `inventory/available_categories/`,
}

const towing_service_urls = {
    all: towing_service + '',
    create: towing_service + '',
    update: towing_service + '',
    delete: towing_service + '',
    single: towing_service + '',
    ratings: towing_service + 'ratings/',
    my_business: towing_service + 'my-business/',
    campaign: towing_service + 'campaign/',
    priority_listing: towing_service + 'priority-listing/',
    services: towing_service + 'services/',
    update_me: towing_service + 'update-me/',
    appointments: towing_service + `apointments/`,
    appointments_booking_insights: towing_service + `apointments/booking-insights/`,
}

const user_profile_urls = {
    all: user_profile + '',
    create: user_profile + '',
    update: user_profile + '',
    delete: user_profile + '',
    single: user_profile + '',
    me: user_profile + 'me/',
    update_me: user_profile + 'update-me/',
}

const not_urls = {
    all: notifications + ``
}

const web_urls = {
    all: webs + `tutorial-videos/`,
    create: webs + `tutorial-videos/`,
    single: webs + `tutorial-videos/`,
    update: webs + `tutorial-videos/`,
    delete: webs + `tutorial-videos/`,
}

export const Apis = {
    auth: auth_urls,
    finance: finance_urls,
    towing_service: towing_service_urls,
    vendor: vendor_urls,
    user_profile: user_profile_urls,
    mechanics: mechanics_urls,
    marketplace: marketplace_urls,
    notifications: not_urls,
    orders: order_urls,
    logistics: logistics_urls,
    support: support_urls,
    conversations: conversations_urls,
    cart: cart_urls,
    user_vehicles: userVehicles_urls,
    webs: web_urls,
}


export const BusinessPageLinks = [
    { tag: 'VENDOR', title: 'a Spare part Vendor', url: '/auth_vendor', link: '/auth_vendor/business_profile', api: Apis.vendor.my_business, create: Apis.vendor.business_profile, update_business: Apis.vendor.update_business },
    { tag: 'MECHANIC', title: 'a Mechanic', url: '/mechuser', link: '/mechuser/business_profile', api: Apis.mechanics.my_business, create: Apis.mechanics.create, update_business: Apis.mechanics.update_business },
    { tag: 'TOWING_SERVICE', title: 'a Towing Service', url: '/auth_towing', link: '/auth_towing/business_profile', api: Apis.towing_service.my_business, create: Apis.towing_service.create },
    { tag: 'LOGISTICS', title: 'a Logistics Partner', url: '/logistics', link: '/logistics/business_profile', api: Apis.logistics.my_business, create: Apis.logistics.profile, update_business: Apis.logistics.update_business },
]

export const clientPostUrl = async (endpoint: string, data: any) => {
    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json',
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}

export const clientFetchUrl = async (endpoint: string) => {
    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json',
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}

export const fetchUrl = async (endpoint: string) => {
    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "GET",
        headers: {
            'Authorization': `Bearer ${Cookies.get(CookieName)}`,
            'Content-Type': 'application/json',
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}

export const postUrl = async (endpoint: string, data: any, type: 'FILE' | 'JSON' = "JSON") => {
    const isFormData = type === "FILE"

    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "POST",
        body: isFormData ? data : JSON.stringify(data),
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            'Authorization': `Bearer ${Cookies.get(CookieName)}`
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}

export const putUrl = async (endpoint: string, data: any, type: 'FILE' | 'JSON' = "JSON") => {
    const isFormData = type === "FILE"

    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "PUT",
        body: isFormData ? data : JSON.stringify(data),
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            'Authorization': `Bearer ${Cookies.get(CookieName)}`
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}

export const patchUrl = async (endpoint: string, data: any, type: 'FILE' | 'JSON' = "JSON") => {
    const isFormData = type === "FILE"

    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "PATCH",
        body: isFormData ? data : JSON.stringify(data),
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            'Authorization': `Bearer ${Cookies.get(CookieName)}`
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}


export const deleteUrl = async (endpoint: string) => {

    const response = await fetch(`${BaseURL}/${endpoint}`, {
        method: "DELETE",
        headers: {
            'Authorization': `Bearer ${Cookies.get(CookieName)}`
        }
    })
    const result = await response.json()
    if (!response.ok) {
        throw new Error(`${result.message || "An error occurred"}`);
    }
    return result
}


// export async function clientFetchUrl(endpoint) {
//     const response = await fetch(`${BaseURL}/${endpoint}`)
//     const data = await response?.json()
//     return data
// }

// export const clientPostUrl = async (endpoint, data) => {
//     const response = await axios.post(`${BaseURL}/${endpoint}`, data)
//     return response
// }

// export const fetchUrl = async (endpoint) => {
//     const response = await fetch(`${BaseURL}/${endpoint}`, {
//         headers: {
//             "Authorization": `Bearer ${Cookies.get(CookieName)}`
//         }
//     })
//     const data = await response.json()
//     return data
// }


// export const postUrl = async (endpoint, data, formtype='text') => {
//     const response = await axios.post(`${BaseURL}/${endpoint}`, data, {
//         headers: {
//             "Authorization": `Bearer ${Cookies.get(CookieName)}`,
//             "Content-Type": formtype === "form" ? "multipart/form-data" : "application/json",
//         }
//     })
//     return response
// }


// export const putUrl = async (endpoint, data) => {
//     const response = await axios.put(`${BaseURL}/${endpoint}`, data, {
//         headers: {
//             "Authorization": `Bearer ${Cookies.get(CookieName)}`
//         }
//     })
//     return response
// }

// export const patchUrl = async (endpoint, data) => {
//     const response = await axios.patch(`${BaseURL}/${endpoint}`, data, {
//         headers: {
//             "Authorization": `Bearer ${Cookies.get(CookieName)}`
//         }
//     })
//     return response
// }


// export const deleteUrl = async (endpoint) => {
//     const response = await axios.delete(`${BaseURL}/${endpoint}`, {
//         headers: {
//             "Authorization": `Bearer ${Cookies.get(CookieName)}`
//         }
//     })
//     // const response = await fetch(`${BaseURL}/${endpoint}`, {
//     //     method: 'DELETE',
//     //     headers: {
//     //         "Authorization": `${Cookies.get(CookieName)}`
//     //     }
//     // })
//     return response
// }

