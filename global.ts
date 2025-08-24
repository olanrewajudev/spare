

export interface priorityProps {
    start_date?: string
    end_date?: string
    is_active?: boolean
    image?: string
    name?: string
    id?: number
    discount_percentage?: number
    business?: {
        description: string
    }
    service?: {
        description: string
    }
}

export interface profileProps {
    first_name?: string
    last_name?: string
    gender?: string
    address?: string
    city?: string
    country?: string
    state?: string
    email?: string
    profile_image?: string
    username?: string
    category?: string
    id?: number
    phone_number?: string
    full_name?: string
}

export interface phoneProps {
    dailcode: string
    number: string
}

export interface businessProps {
    state: string
    stars: number
    business_type: string
    status: string
    profile_image: string
    name: string
    address: string
    work_days: string
    id: number
}

export interface businessTagProps {
    create: string
    url: string
    title: string
    update_business?: string
}

export interface businessOptionFormProps {
    name?: string,
    description?: string,
    profile_completed?: boolean,
    work_days?: string[],
    open_time?: string,
    close_time?: string,
    phone_numbers?: string[],
    state?: string,
    address?: string,
    supporting_images?: string[],
    profile_image?: string,
    business_type?: string,
    payment_type?: string[],
    nin_number?: string,
    cac_documennt?: string,

    status?: string
    id?: number
    cac_document?: string
    created_at?: string
    driver_license?: string
    training_cert?: string
}

export interface businessFormProps {
    name: string,
    description: string,
    profile_completed: boolean,
    work_days?: string[],
    open_time: string,
    close_time: string,
    phone_numbers: string[],
    state: string,
    address: string,
    supporting_images?: string[],
    profile_image: string,
    business_type: string,
    payment_type: string[],
    nin_number: string,
    cac_documennt: string,

    status: string
    id: number
    cac_document: string
    created_at: string
    driver_license?: string
    training_cert?: string
}

export interface videoProps {
    title?: string
    language?: string
    user_type?: string
    video_url?: string
    description?: string
    id?: number
    url?: string
}

export interface mechanicProps {
    business_type: string
    status: string
    id: number
    profile_image: string
    name: string
    address: string
    state: string
    stars: string
}

export interface InventoryProps {
    quantity_in_stock: number
    name: string
    price: number
    description: string
}

export interface VendorOrderProps {
    id?: number
    created_at?: string
    order_status?: string
    total_amount?: string
    payment_status?: string
    payment_method?: string
    delivery_information?: {
        first_name: string
        last_name: string
        phone_number: string
        address: string
        city: string
        state: string
    }
    service_fee?: string
    delivery_fee?: string
    vendor_orders?: {
        items: {}[]
    }[]
    subtotal?: string
    tracking_number?: number
    customer?: {
        full_name: string
    }
    items?: {
        unit_price: string
        quantity: number
        product: {
            media: string[]
            name: string
            price: string
        }
    }[]
    unit_price: number
    quantity: number
    product: {
        media: string[]
        name: string
        price: number
    }
    product_reviews: {
        product: {
            name: string
        }
        rating: number 
        review: string
        user: {
            first_name: string
            profile_image: string
            last_name: string
        }
    }
}

export interface sparePartsProps {
    slug: string
    media: string[]
    name: string
    brand: string
    quantity_in_stock: number
    in_stock: boolean
    price: number
}

export interface cartProps {
    id: number
    cartQuantity: number
    name: string
    media: string[]
    price: number
}

export interface toCartProps {
    product_id: number
    quantity: number
}

export interface towingProps {
    results?: {
        business_type: string 
        status: string 
        id: number 
        profile_image: string 
        stars: number 
        name: string
        address: string 
        state: string
    }[]
    count?: number
}

export interface towingServiceProps {
    results?: {
        id: string 
        name: string
    }[]
    count?: number
}