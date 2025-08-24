
import parsePhoneNumber from 'libphonenumber-js'
import type { ReactNode } from 'react'
import { toast } from "sonner"



export const NairaSign = "₦"
export const CookieName = 'cks'
export const CategoryCookie = 'catcks'
export const MechanicRequestLocal = 'mrl'
export const TowingRequestLocal = 'trl'
export const SiteName = 'NSpare'

export const localCart = '_NSpare-cart'

export const dateFormat = 'YYYY/MM/DD';

export const Pags = [
    "1", "2", "...", "9", "10"
]



export const BusinessTags = ['towing', 'mechanic', 'vendor']

export const OrdersCategory = [
    { title: "Spare Part", value: "sparepart" },
    { title: "Towing Services", value: "TOWING_SERVICE" },
    { title: "Mechanics", value: "MECHANIC" },
]

export function CalculateCartSubTotal(items: {price: number, cartQuantity: number}[]) {
    let amount = 0
    items.map(ele => {
        amount += Number(ele.price) * ele.cartQuantity
    })
    return amount
}



export const UserCategories = [
    // {title: "All Users", value:"all"},
    { title: "Vehicle Owners", value: "VEHICLE_OWNER" },
    { title: "Vendors", value: "VENDOR" },
    { title: "Towing Services", value: "TOWING_SERVICE" },
    { title: "Mechanics", value: "MECHANIC" },
    { title: "Logistics", value: "LOGISTICS" },
]


export const Swals = (title: string, text: string, icon: string) => {
    if (icon === 'warn') {
        return toast.warning(title, { description: text })
    }
    if (icon === 'success') {
        return toast.success(title, { description: text })
    }
    if (icon === 'error') {
        return toast.error(title, { description: text })
    }
    if (icon === 'info') {
        return toast.info(title, { description: text })
    }
}

export const CatchError = (error: any) => {
    const errors: string[] = []
    const getErrors = error?.response?.data?.errors
    if (getErrors?.length > 0) {
        getErrors.map((ele: {detail: string}) => {
            const getData = `${ele.detail} `
            // const getData = ` ${ele?.attr} - ${ele.detail} `
            errors.push(getData)
        })
    }

    return `${errors.join(', \b \n')}`
}
export function extractDialingCode(number: string) {
    const phoneNumber: any = parsePhoneNumber(number)
    phoneNumber.formatInternational()
    return {
        dailcode: `+${phoneNumber.countryCallingCode}`,
        number: phoneNumber.nationalNumber,
    }
}




export const SideTags = [
    {
        title: 'vehicle owners',
        tag: 'vehicle_owner'
    },
    {
        title: 'auto mechanic',
        tag: 'mechanic'
    },
    {
        title: 'vendor',
        tag: 'spare_parts_vendor'
    },
    {
        title: 'towing service',
        tag: 'towing'
    },
]

export const TopTags = [
    {
        title: 'English',
        tag: 'en'
    },
    {
        title: 'Igbo',
        tag: 'ig'
    },
    {
        title: 'Hausa',
        tag: 'ha'
    },
    {
        title: 'Yoruba',
        tag: 'yo'
    }
]


export const MechanicAccountTypes = [
  { value: "PENDING", title: "PENDING" },
  { value: "FAILED", title: "FAILED" },
  { value: "PASSED", title: "PASSED" },
  { value: "Rejected", title: "REJECTED" },
  { value: "LICENSED", title: "LICENSED" },
  { value: "SUSPENDED", title: "SUSPENDED" },
  { value: "Expired", title: "EXPIRED" },
  { value: "Community Member", title: "COMMUNITY MEMBER" },
  { value: "Verified", title: "VERIFIED" },
]


export const LoginPageLinks = [
    { tag: 'VENDOR', link: '/auth_vendor' },
    { tag: 'TOWING_SERVICE', link: '/auth_towing' },
    { tag: 'LOGISTICS', link: '/logistics' },
    { tag: 'MECHANIC', link: '/mechuser' },
    { tag: 'VEHICLE_OWNER', link: '/user' },
]

export const convertToBase64 = (file: any) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function (e: any) {
            const target = e.target as FileReader;
            if (target && typeof target.result === 'string') {
                const data = {
                    data: target.result.split(",")[1], // Base64-encoded file data
                    type: file.type, // MIME type of the file
                    name: file.name, // Original file name
                };
                resolve(data);
            }
        };
        reader.onerror = function (error) {
            reject(error);
        };
        reader.readAsDataURL(file);
    });
};

export const AllMechanicOptions = ["All", "Car Repair", "Car Maintenance", "Car Detailing", "Car Diagnosis"]

export const LocalStates = [
    {
        "id": 303,
        "name": "Abia",
        "state_code": "AB",
        "latitude": "5.45273540",
        "longitude": "7.52484140",
        "type": "state"
    },
    {
        "id": 293,
        "name": "Abuja Federal Capital Territory",
        "state_code": "FC",
        "latitude": "8.89406910",
        "longitude": "7.18604020",
        "type": "capital territory"
    },
    {
        "id": 320,
        "name": "Adamawa",
        "state_code": "AD",
        "latitude": "9.32647510",
        "longitude": "12.39838530",
        "type": "state"
    },
    {
        "id": 304,
        "name": "Akwa Ibom",
        "state_code": "AK",
        "latitude": "4.90573710",
        "longitude": "7.85366750",
        "type": "state"
    },
    {
        "id": 315,
        "name": "Anambra",
        "state_code": "AN",
        "latitude": "6.22089970",
        "longitude": "6.93695590",
        "type": "state"
    },
    {
        "id": 312,
        "name": "Bauchi",
        "state_code": "BA",
        "latitude": "10.77606240",
        "longitude": "9.99919430",
        "type": "state"
    },
    {
        "id": 305,
        "name": "Bayelsa",
        "state_code": "BY",
        "latitude": "4.77190710",
        "longitude": "6.06985260",
        "type": "state"
    },
    {
        "id": 291,
        "name": "Benue",
        "state_code": "BE",
        "latitude": "7.33690240",
        "longitude": "8.74036870",
        "type": "state"
    },
    {
        "id": 307,
        "name": "Borno",
        "state_code": "BO",
        "latitude": "11.88463560",
        "longitude": "13.15196650",
        "type": "state"
    },
    {
        "id": 314,
        "name": "Cross River",
        "state_code": "CR",
        "latitude": "5.87017240",
        "longitude": "8.59880140",
        "type": "state"
    },
    {
        "id": 316,
        "name": "Delta",
        "state_code": "DE",
        "latitude": "33.74537840",
        "longitude": "-90.73545080",
        "type": "state"
    },
    {
        "id": 311,
        "name": "Ebonyi",
        "state_code": "EB",
        "latitude": "6.26492320",
        "longitude": "8.01373020",
        "type": "state"
    },
    {
        "id": 318,
        "name": "Edo",
        "state_code": "ED",
        "latitude": "6.63418310",
        "longitude": "5.93040560",
        "type": "state"
    },
    {
        "id": 309,
        "name": "Ekiti",
        "state_code": "EK",
        "latitude": "7.71898620",
        "longitude": "5.31095050",
        "type": "state"
    },
    {
        "id": 289,
        "name": "Enugu",
        "state_code": "EN",
        "latitude": "6.53635300",
        "longitude": "7.43561940",
        "type": "state"
    },
    {
        "id": 310,
        "name": "Gombe",
        "state_code": "GO",
        "latitude": "10.36377950",
        "longitude": "11.19275870",
        "type": "state"
    },
    {
        "id": 308,
        "name": "Imo",
        "state_code": "IM",
        "latitude": "5.57201220",
        "longitude": "7.05882190",
        "type": "state"
    },
    {
        "id": 288,
        "name": "Jigawa",
        "state_code": "JI",
        "latitude": "12.22801200",
        "longitude": "9.56158670",
        "type": "state"
    },
    {
        "id": 294,
        "name": "Kaduna",
        "state_code": "KD",
        "latitude": "10.37640060",
        "longitude": "7.70945370",
        "type": "state"
    },
    {
        "id": 300,
        "name": "Kano",
        "state_code": "KN",
        "latitude": "11.74706980",
        "longitude": "8.52471070",
        "type": "state"
    },
    {
        "id": 313,
        "name": "Katsina",
        "state_code": "KT",
        "latitude": "12.37967070",
        "longitude": "7.63057480",
        "type": "state"
    },
    {
        "id": 290,
        "name": "Kebbi",
        "state_code": "KE",
        "latitude": "11.49420030",
        "longitude": "4.23333550",
        "type": "state"
    },
    {
        "id": 298,
        "name": "Kogi",
        "state_code": "KO",
        "latitude": "7.73373250",
        "longitude": "6.69058360",
        "type": "state"
    },
    {
        "id": 295,
        "name": "Kwara",
        "state_code": "KW",
        "latitude": "8.96689610",
        "longitude": "4.38740510",
        "type": "state"
    },
    {
        "id": 306,
        "name": "Lagos",
        "state_code": "LA",
        "latitude": "6.52437930",
        "longitude": "3.37920570",
        "type": "state"
    },
    {
        "id": 301,
        "name": "Nasarawa",
        "state_code": "NA",
        "latitude": "8.49979080",
        "longitude": "8.19969370",
        "type": "state"
    },
    {
        "id": 317,
        "name": "Niger",
        "state_code": "NI",
        "latitude": "9.93092240",
        "longitude": "5.59832100",
        "type": "state"
    },
    {
        "id": 323,
        "name": "Ogun",
        "state_code": "OG",
        "latitude": "6.99797470",
        "longitude": "3.47373780",
        "type": "state"
    },
    {
        "id": 321,
        "name": "Ondo",
        "state_code": "ON",
        "latitude": "6.91486820",
        "longitude": "5.14781440",
        "type": "state"
    },
    {
        "id": 322,
        "name": "Osun",
        "state_code": "OS",
        "latitude": "7.56289640",
        "longitude": "4.51995930",
        "type": "state"
    },
    {
        "id": 296,
        "name": "Oyo",
        "state_code": "OY",
        "latitude": "8.15738090",
        "longitude": "3.61465340",
        "type": "state"
    },
    {
        "id": 302,
        "name": "Plateau",
        "state_code": "PL",
        "latitude": "9.21820930",
        "longitude": "9.51794880",
        "type": "state"
    },
    {
        "id": 4926,
        "name": "Rivers",
        "state_code": "RI",
        "latitude": "5.02134200",
        "longitude": "6.43760220",
        "type": "state"
    },
    {
        "id": 292,
        "name": "Sokoto",
        "state_code": "SO",
        "latitude": "13.05331430",
        "longitude": "5.32227220",
        "type": "state"
    },
    {
        "id": 319,
        "name": "Taraba",
        "state_code": "TA",
        "latitude": "7.99936160",
        "longitude": "10.77398630",
        "type": "state"
    },
    {
        "id": 297,
        "name": "Yobe",
        "state_code": "YO",
        "latitude": "12.29387600",
        "longitude": "11.43904110",
        "type": "state"
    },
    {
        "id": 299,
        "name": "Zamfara",
        "state_code": "ZA",
        "latitude": "12.12218050",
        "longitude": "6.22358190",
        "type": "state"
    }
]

export function scrollToBottom() {
    const container = document.querySelector('.chatbody-container')
    if (container && container.scrollHeight) {
        container.scrollTop = container.scrollHeight;
    }
}

export function scrollToTop() {
    const container = document.querySelector('.scrolls')
    if (container) {
        document.documentElement.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}
