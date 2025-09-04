import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout("layouts/general-layout.tsx", [
        index("routes/general/home.tsx"),
        route("about-us", "routes/general/about-us.tsx"),
        route("terms-and-conditions", "routes/general/terms-and-condition.tsx"),
        route("privacy-policy", "routes/general/privacy-policy.tsx"),
        route("blogs", "routes/general/blogs.tsx"),
        route("contact-us", "routes/general/contact-us.tsx"),
        route("careers", "routes/general/career.tsx"),
        route("enterprise", "routes/general/enterprises.tsx"),
        route("startup", "routes/general/startup.tsx"),
        route("support", "routes/general/support.tsx"),
        route("government", "routes/general/government.tsx"),
        route("cookies", "routes/general/cookies.tsx"),
        route("features", "routes/general/features.tsx"),
        route("tutorials", "routes/general/tutorials.tsx"),
        route("services", "routes/general/services.tsx"),
        // layout("layouts/form-layout.tsx", [
        //     route("login", "routes/general/forms/login.tsx"),
        //     route("reset-password", "routes/general/forms/reset-password.tsx"),
        //     route("forgot-password", "routes/general/forms/forgot-password.tsx"),
        //     route("admin/login", "routes/general/forms/admin-login.tsx"),
        //     route("signup", "routes/general/forms/signup/signup.tsx"),
        //     route("signup/verify-email", "routes/general/forms/signup/signup-verify-email.tsx"),
        //     route("signup/:name/:label", "routes/general/forms/signup/signup-main.tsx"),
        // ]),
        // ...existing code...
        layout("layouts/form-layout.tsx", [
            route("login", "routes/general/Forms/login.tsx"),
            route("reset-password", "routes/general/Forms/reset-password.tsx"),
            route("forgot-password", "routes/general/Forms/forgot-password.tsx"),
            route("admin/login", "routes/general/Forms/admin-login.tsx"),
            route("signup", "routes/general/Forms/signup/signup.tsx"),
            route("signup/verify-email", "routes/general/Forms/signup/signup-verify-email.tsx"),
            route("signup/:name/:label", "routes/general/Forms/signup/signup-main.tsx"),
        ]),
// ...existing code...
        ...prefix("mechanics", [
            route("", "routes/general/mechanics/mechanics.tsx"),
            route("/:slug", "routes/general/mechanics/single-mechanic.tsx"),
            route("/:slug/checkout", "routes/general/mechanics/mechanic-checkout.tsx"),
            route("/:slug/request", "routes/general/mechanics/mechanic-request.tsx"),
        ]),
        ...prefix("spare-parts", [
            route("", "routes/general/spare-parts/spare-parts.tsx"),
            route("/:slug", "routes/general/spare-parts/single-spare-part.tsx"),
            route("/cart", "routes/general/spare-parts/spare-parts-cart.tsx"),
            route("/cart/checkout", "routes/general/spare-parts/spare-parts-cart-checkout.tsx"),
            route("/cart/checkout/confirmation", "routes/general/spare-parts/spare-parts-cart-checkout-confirmation.tsx"),
        ]),
        ...prefix("towing", [
            route("", "routes/general/towing/towing.tsx"),
            ...prefix("/:id", [
                route("", "routes/general/towing/single-towing.tsx"),
                route("/checkout", "routes/general/towing/towing-checkout.tsx"),
                route("request", "routes/general/towing/towing-request.tsx"),
            ])
        ])

    ]),
    layout("layouts/admin-layout.tsx", [
        ...prefix("admin", [
            route("", "routes/admin/admin-home.tsx"),
            route("settings", "routes/admin/admin-settings.tsx"),
        ])
    ]),

    layout("layouts/auth-towing-layout.tsx", [
        ...prefix("auth-towing", [
            route("ads", "routes/auth/auth-towing/ads.tsx"),
            route("analytics", "routes/auth/auth-towing/analytics.tsx"),
            route("", "routes/auth/auth-towing/auth-towing.tsx"),
            route("business-profile", "routes/auth/auth-towing/business-profile.tsx"),
            route("notification", "routes/auth/auth-towing/notification.tsx"),
            route("orders", "routes/auth/auth-towing/orders.tsx"),
            route("overview", "routes/auth/auth-towing/overview.tsx"),
            route("reviews", "routes/auth/auth-towing/reviews.tsx"),
            route("settings", "routes/auth/auth-towing/settings.tsx"),
            route("wallets", "routes/auth/auth-towing/wallet.tsx"),
        ])
    ]),
    layout("layouts/auth-user-layout.tsx", [
        ...prefix("user", [
            route("", "routes/auth/user/user.tsx"),
            route("orders", "routes/auth/user/order.tsx"),
            route("services", "routes/auth/user/services.tsx"),
            route("messages", "routes/auth/user/messages.tsx"),
            route("wallet", "routes/auth/user/wallet.tsx"),
            route("settings", "routes/auth/user/settings.tsx"),
        ])
    ]),
    layout("layouts/auth-vendor-layout.tsx", [
        ...prefix("auth-vendor", [
            route("", "routes/auth/auth-vendor/auth-vendor.tsx"),
            route("ads", "routes/auth/auth-vendor/ads.tsx"),
            route("addproduct", "routes/auth/auth-vendor/addproduct.tsx"),
            route("business-profile", "routes/auth/auth-vendor/business-profile.tsx"),
            route("inventory", "routes/auth/auth-vendor/inventory.tsx"),
            route("orders", "routes/auth/auth-vendor/orders.tsx"),
            route("inventoryproduct", "routes/auth/auth-vendor/inventoryproduct.tsx"),
            route("reviews", "routes/auth/auth-vendor/reviews.tsx"),
            route("messages", "routes/auth/auth-vendor/messages.tsx"),
            route("settings", "routes/auth/auth-vendor/settings.tsx"),
        ])
    ]),

    layout("layouts/business-profile-layout.tsx", [
        ...prefix("business-profile", [
            route("", "routes/auth/business-profile/business-profile.tsx"),

        ])
    ]),
    layout("layouts/auth-layout.tsx", [
        ...prefix("notification", [
            route("", "routes/auth/notification/notification.tsx"),

        ])
    ]),

    layout("layouts/logistics-layout.tsx", [
        ...prefix("logistics", [
            route("business-profile", "routes/auth/logistics/business-profile.tsx"),
            route("", "routes/auth/logistics/logistics.tsx"),
            route("messages", "routes/auth/logistics/messages.tsx"),
            route("request-detail", "routes/auth/logistics/request-detail.tsx"),
            route("requests", "routes/auth/logistics/requests.tsx"),
            route("settings", "routes/auth/logistics/settings.tsx"),
            route("schedule", "routes/auth/logistics/schedule.tsx"),
            route("reviews", "routes/auth/logistics/reviews.tsx"),

        ])
    ]),
    layout("layouts/mechuser-layout.tsx", [
        ...prefix("mechuser", [
            route("business-profile", "routes/auth/mechuser/business-profile.tsx"),
            route("", "routes/auth/mechuser/mechuser.tsx"),
            route("messages", "routes/auth/mechuser/messages.tsx"),
            route("requests", "routes/auth/mechuser/request.tsx"),
            route("settings", "routes/auth/mechuser/settings.tsx"),
            route("schedule", "routes/auth/mechuser/schedules.tsx"),
            route("single-schedule", "routes/auth/mechuser/single-schedule.tsx"),
            route("reviews", "routes/auth/mechuser/reviews.tsx"),
            route("ads", "routes/auth/mechuser/ads.tsx"),

        ])
    ]),
] satisfies RouteConfig;
